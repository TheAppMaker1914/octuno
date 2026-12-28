/* Kleine DOM-testfixture voor Node: alleen de API's die de lescode gebruikt.
 * Geen echte browser. SVG-kaart, mobiele layout en toetsenbord vereisen een toesteltest.
 */
function decode(s) {
    return s.replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/g, a =>
        ({"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'","&apos;":"'","&nbsp;":" "})[a]);
}
class Element {
    constructor(tag) {
        this.tagName = tag.toUpperCase(); this.children = []; this.attributes = {};
        this.dataset = {}; this.style = {}; this.listeners = {}; this.className = "";
        this.disabled = false; this.hidden = false; this.value = "";
        this.classList = {
            contains: x => this.className.split(/\s+/).includes(x),
            add: (...xs) => { this.className = [...new Set([...this.className.split(/\s+/).filter(Boolean), ...xs])].join(" "); },
            remove: (...xs) => { this.className = this.className.split(/\s+/).filter(x=>!xs.includes(x)).join(" "); },
            toggle: (x, on = !this.classList.contains(x)) => { on ? this.classList.add(x) : this.classList.remove(x); return on; }
        };
    }
    get textContent() { return this.children.map(x => typeof x === "string" ? x : x.textContent).join(""); }
    set textContent(s) { this.children = [String(s)]; }
    set innerHTML(html) {
        this.children = [];
        const stack = [this];
        for (const token of (html.match(/<[^>]*>|[^<]+/g) || [])) {
            if (token.startsWith("</")) { if (stack.length > 1) stack.pop(); }
            else if (token.startsWith("<")) {
                if (/^<!--/.test(token)) continue;
                const m = token.match(/^<([a-z0-9]+)/i);
                if (!m) continue;
                const e = new Element(m[1]);
                const c = token.match(/class=["']([^"']*)["']/);
                if (c) e.className = c[1];
                stack.at(-1).append(e);
                if (!/^(BR|HR|IMG|INPUT|META|LINK)$/i.test(e.tagName)) stack.push(e);
            } else stack.at(-1).append(decode(token));
        }
    }
    append(...items) { this.children.push(...items); }
    prepend(...items) { this.children.unshift(...items); }
    appendChild(n) { this.append(n); return n; }
    replaceChildren(...items) { this.children = items; }
    setAttribute(k,v) { this.attributes[k] = String(v); }
    getAttribute(k) { return this.attributes[k] ?? null; }
    addEventListener(k,fn) { (this.listeners[k] ||= []).push(fn); }
    dispatch(k) { for(const fn of this.listeners[k]||[]) fn({ target:this, preventDefault(){} }); }
    click() { if (!this.disabled && !this.hidden) { this.dispatch("click"); this.onclick?.(); } }
    focus() {} scrollIntoView() {}
    querySelectorAll(selector) {
        const selectors = selector.split(",").map(s=>s.trim());
        const hits = [];
        const visit = n => {
            if (typeof n === "string") return;
            if (selectors.some(s=>s.startsWith(".") ? n.classList.contains(s.slice(1)) : n.tagName === s.toUpperCase())) hits.push(n);
            n.children.forEach(visit);
        };
        this.children.forEach(visit);
        return hits;
    }
    querySelector(s) { return this.querySelectorAll(s)[0] || null; }
}
function createDOM(html) {
    const ids = new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element("div")]));
    const container = new Element("main");
    const document = {
        createElement: tag => new Element(tag), body: new Element("body"),
        getElementById: id => ids.get(id) || null,
        querySelectorAll: () => [], querySelector: s => s === ".container" ? container : null
    };
    return { document, ids };
}
module.exports = { createDOM };
