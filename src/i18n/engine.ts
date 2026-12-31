/*
 * Tradução da interface por dicionário.
 * O site é escrito em português. Quando o idioma é inglês, cada texto visível
 * (e alt, aria-label, title, placeholder) que tem tradução no dicionário é trocado
 * no próprio DOM, e o original fica guardado para voltar ao português sem recarregar.
 * Um MutationObserver traduz o que o React renderiza depois (troca de página, abas, estados).
 */
const ATTRS = ["alt", "aria-label", "title", "placeholder"] as const;
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);

const norm = (s: string) => s.replace(/[\s\u00a0]+/g, " ").trim();

let dict = new Map<string, string>();
const origText = new WeakMap<Text, string>();
const mineText = new WeakMap<Text, string>();
const origAttr = new WeakMap<Element, Map<string, string>>();
const mineAttr = new WeakMap<Element, Map<string, string>>();
const touchedText = new Set<Text>();
const touchedEl = new Set<Element>();

/* Solta os nós que já saíram da página, para a lista não crescer sem fim. */
function prune() {
  touchedText.forEach((n) => { if (!n.isConnected) touchedText.delete(n); });
  touchedEl.forEach((e) => { if (!e.isConnected) touchedEl.delete(e); });
}

let observer: MutationObserver | null = null;
let resizeTimer = 0;

function skipped(el: Element | null): boolean {
  for (let e = el; e; e = e.parentElement) {
    if (SKIP.has(e.tagName) || e.hasAttribute("data-no-tr")) return true;
  }
  return false;
}

/* Textos montados com um nome no meio (rótulos de acessibilidade, títulos de cards). */
const PATTERNS: [RegExp, (m: RegExpMatchArray, t: (s: string) => string) => string][] = [
  [/^Ir para (.+)$/, (m, t) => `Go to ${t(m[1])}`],
  [/^Abrir projeto: (.+)$/, (m, t) => `Open project: ${t(m[1])}`],
  [/^Abrir o caso (.+)$/, (m, t) => `Open the ${t(m[1])} case`],
  [/^Mostrar (.+)$/, (m, t) => `Show ${t(m[1])}`],
  [/^Ficha do case (.+)$/, (m, t) => `${t(m[1])} case summary`],
  [/^Copiar (#[0-9A-Fa-f]{3,8})$/, (m) => `Copy ${m[1]}`],
];

function lookup(raw: string): string | undefined {
  const k = norm(raw);
  if (!k) return undefined;
  const hit = dict.get(k);
  if (hit !== undefined) return hit;
  for (const [re, fn] of PATTERNS) {
    const m = k.match(re);
    if (m) return fn(m, (s) => dict.get(s) ?? s);
  }
  return undefined;
}

function trText(n: Text) {
  const v = n.nodeValue ?? "";
  if (mineText.get(n) === v) return;
  if (skipped(n.parentElement)) return;
  const t = lookup(v);
  if (t === undefined) return;
  const lead = v.match(/^[\s\u00a0]*/)![0];
  const trail = v.match(/[\s\u00a0]*$/)![0];
  const out = lead + t + trail;
  origText.set(n, v);
  mineText.set(n, out);
  touchedText.add(n);
  n.nodeValue = out;
}

function trAttrs(el: Element) {
  if (skipped(el)) return;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v == null) continue;
    const mine = mineAttr.get(el);
    if (mine?.get(a) === v) continue;
    const t = lookup(v);
    if (t === undefined) continue;
    if (!origAttr.has(el)) origAttr.set(el, new Map());
    if (!mineAttr.has(el)) mineAttr.set(el, new Map());
    origAttr.get(el)!.set(a, v);
    mineAttr.get(el)!.set(a, t);
    touchedEl.add(el);
    el.setAttribute(a, t);
  }
}

function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return trText(root as Text);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const el = root as Element;
  if (skipped(el)) return;
  trAttrs(el);
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) trText(n as Text);
    else trAttrs(n as Element);
  }
}

function nudgeLayout() {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
}

function translateTitle() {
  const t = lookup(document.title);
  if (t) document.title = t;
}

export function startEnglish(entries: Record<string, string>) {
  dict = new Map(Object.entries(entries).map(([k, v]) => [norm(k), v]));
  const root = document.body;
  walk(root);
  translateTitle();
  nudgeLayout();
  observer?.disconnect();
  observer = new MutationObserver((records) => {
    let changed = false;
    for (const r of records) {
      if (r.type === "characterData") {
        trText(r.target as Text);
        changed = true;
      } else if (r.type === "attributes") {
        trAttrs(r.target as Element);
      } else {
        r.addedNodes.forEach((n) => walk(n));
        if (r.addedNodes.length) changed = true;
      }
    }
    if (changed) {
      nudgeLayout();
      if (touchedText.size > 20000) prune();
    }
  });
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
}

export function stopEnglish() {
  observer?.disconnect();
  observer = null;
  touchedText.forEach((n) => {
    const o = origText.get(n);
    if (o !== undefined && mineText.get(n) === n.nodeValue) n.nodeValue = o;
    mineText.delete(n);
  });
  touchedText.clear();
  touchedEl.forEach((el) => {
    const o = origAttr.get(el);
    const m = mineAttr.get(el);
    o?.forEach((v, a) => {
      if (m?.get(a) === el.getAttribute(a)) el.setAttribute(a, v);
    });
    mineAttr.delete(el);
  });
  touchedEl.clear();
  nudgeLayout();
}
