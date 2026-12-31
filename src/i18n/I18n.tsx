import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { startEnglish, stopEnglish } from "./engine";

export type Lang = "pt" | "en";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "pt", setLang: () => {} });
export const useLang = () => useContext(Ctx);

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "pt") {
      localStorage.setItem("lang", q);
      return q;
    }
    if (localStorage.getItem("lang") === "en") return "en";
  } catch {
    /* sem acesso ao armazenamento: fica em português */
  }
  return "pt";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    let cancelled = false;
    if (lang === "en") {
      // O dicionário só é baixado quando alguém escolhe inglês.
      import("./en").then(({ en }) => {
        if (!cancelled) startEnglish(en);
      });
    } else {
      stopEnglish();
    }
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      }
    } catch {
      /* a escolha vale só nesta visita */
    }
  }, []);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label={lang === "en" ? "Language" : "Idioma"} data-no-tr>
      {(["pt", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l === "en" ? "en" : "pt-BR"}
          className={lang === l ? "is-active" : ""}
          aria-pressed={lang === l}
          title={l === "en" ? "View in English" : "Ver em português"}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
