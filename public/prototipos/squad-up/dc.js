/* Squad Up: mini runtime that renders the design templates with Preact */
(function () {
  var P = window.preact, h = P.h;
  var FULL = /^\s*\{\{([^{}]+)\}\}\s*$/, ANY = /\{\{([^{}]+)\}\}/g;
  var BOOL = { checked: 1, disabled: 1, selected: 1, readonly: 1, required: 1, autoplay: 1, muted: 1, loop: 1, playsinline: 1, hidden: 1 };
  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    var v = scope, parts = path.split('.');
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function val(str, scope) {
    var m = str.match(FULL);
    if (m) return lookup(m[1], scope);
    return str.replace(ANY, function (_, e) { var v = lookup(e, scope); return v == null ? '' : String(v); });
  }
  function kids(node, scope, out) { for (var c = node.firstChild; c; c = c.nextSibling) conv(c, scope, out); }
  function conv(node, scope, out) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t.indexOf('{{') < 0) { out.push(t); return; }
      var v = val(t, scope); out.push(v == null || v === false ? '' : String(v)); return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = val(node.getAttribute('list'), scope) || [], as = node.getAttribute('as');
      for (var i = 0; i < list.length; i++) { var s = Object.create(scope); s[as] = list[i]; kids(node, s, out); }
      return;
    }
    if (tag === 'sc-if') { if (val(node.getAttribute('value'), scope)) kids(node, scope, out); return; }
    var props = {};
    for (var j = 0; j < node.attributes.length; j++) {
      var a = node.attributes[j], n = a.name;
      if (n.indexOf('hint-') === 0) continue;
      var v2 = a.value.indexOf('{{') >= 0 ? val(a.value, scope) : a.value;
      if (BOOL[n] && v2 === '') v2 = true;
      if (v2 === false || v2 == null) continue;
      props[n] = v2;
    }
    var c = []; kids(node, scope, c);
    out.push(h.apply(null, [tag, props].concat(c)));
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    Object.assign(this.state, typeof p === 'function' ? p(this.state) : p);
    schedule();
  };
  window.DCLogic = DCLogic;

  var tpl = document.getElementById('dc-template').content;
  var root = document.getElementById('app');
  var src = document.getElementById('dc-logic').textContent;
  var Comp = new Function('DCLogic', src + '\n;return Component;')(DCLogic);
  var inst = new Comp({});
  var pending = false;
  function draw() {
    pending = false;
    var out = []; kids(tpl, inst.renderVals(), out);
    P.render(h.apply(null, [P.Fragment, null].concat(out)), root);
  }
  function schedule() { if (!pending) { pending = true; Promise.resolve().then(draw); } }
  draw();
  if (inst.componentDidMount) inst.componentDidMount();
  if (location.hash) {
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) setTimeout(function () { el.scrollIntoView(); }, 60);
  }
})();
