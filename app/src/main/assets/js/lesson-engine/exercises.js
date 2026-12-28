/* Afzonderlijke renderers – met muis, toetsenbord en touch te bedienen. */
(function (E) {
    "use strict";
    function el(tag, text, cls) {
        const n = document.createElement(tag);
        if (text !== undefined) n.textContent = text;
        if (cls) n.className = cls;
        return n;
    }
    function button(text, cb, cls = "") {
        const b = el("button", text, cls);
        b.type = "button";
        b.addEventListener("click", cb);
        return b;
    }
    function choice(q, host, changed) {
        const items = E.shuffle(q.options.map((label, index) => ({ label, index })));
        const group = el("div", undefined, "oe-choices");
        const inputs = [];
        for (const item of items) {
            const b = button(item.label, () => {
                inputs.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
                changed(item.index, true);
            }, "answer oe-choice");
            b.setAttribute("aria-pressed", "false");
            inputs.push(b); group.append(b);
        }
        host.append(group);
    }
    function order(q, host, changed) {
        const items = E.shuffle(q.tokens.map((label, index) => ({ label, index })));
        // Als de shuffle toevallig exact het antwoord toont: draai de volgorde.
        if (items.length > 1 && q.accepted.some(a => E.normalize(a) === E.normalize(items.map(x => x.label).join(" ")))) {
            items.push(items.shift());
        }
        let chosen = [];
        const target = el("div", undefined, "oe-tiles oe-target");
        const bank = el("div", undefined, "oe-tiles oe-bank");
        const reset = button("Opnieuw ordenen", () => { chosen = []; draw(); }, "secondary oe-small");
        function draw() {
            target.replaceChildren(); bank.replaceChildren();
            if (!chosen.length) target.append(el("span", "Tik op de woorden hieronder.", "oe-muted"));
            chosen.forEach(x => target.append(button(x.label, () => {
                chosen = chosen.filter(y => y.index !== x.index); draw();
            }, "oe-tile")));
            items.forEach(x => {
                const b = button(x.label, () => { chosen.push(x); draw(); }, "secondary oe-tile");
                b.disabled = chosen.some(y => y.index === x.index);
                bank.append(b);
            });
            reset.disabled = chosen.length === 0;
            changed(chosen.map(x => x.label), chosen.length === items.length);
        }
        host.append(el("p", "Jouw volgorde:", "oe-muted"), target, bank, reset);
        draw();
    }
    function matching(q, host, changed) {
        // Links een woord selecteren, rechts een betekenis. Tik op een bestaande
        // koppeling links om die te wissen. Geen directe hints tijdens de toets.
        const leftItems = E.shuffle(q.pairs.map((p, index) => ({ label: p[0], index })));
        const rightItems = E.shuffle(q.pairs.map((p, index) => ({ label: p[1], index })));
        let selected = null;
        const pairs = {};
        const grid = el("div", undefined, "oe-match-grid");
        const leftCol = el("div", undefined, "oe-match-col"), rightCol = el("div", undefined, "oe-match-col");
        function draw() {
            leftCol.replaceChildren(); rightCol.replaceChildren();
            leftItems.forEach(item => {
                const hasPair = Object.prototype.hasOwnProperty.call(pairs, item.index);
                const target = hasPair ? q.pairs[pairs[item.index]][1] : "";
                const b = button(item.label, () => {
                    if (hasPair) delete pairs[item.index];
                    selected = item.index; draw();
                }, "answer oe-match");
                b.setAttribute("aria-pressed", String(selected === item.index));
                if (hasPair) b.append(el("small", "↔ " + target));
                leftCol.append(b);
            });
            rightItems.forEach(item => {
                const used = Object.values(pairs).includes(item.index);
                const b = button(item.label, () => {
                    if (selected === null || used) return;
                    pairs[selected] = item.index; selected = null; draw();
                }, "secondary oe-match");
                b.disabled = used || selected === null;
                if (used) b.append(el("small", "Gekoppeld"));
                rightCol.append(b);
            });
            changed({ ...pairs }, Object.keys(pairs).length === q.pairs.length);
        }
        grid.append(leftCol, rightCol);
        host.append(el("p", "Kies links en daarna rechts. Tik links op een koppeling om die te wijzigen.", "oe-muted"), grid);
        draw();
    }
    function written(q, host, changed, submit) {
        const input = el(q.type === "translation" || q.type === "correction" ? "textarea" : "input");
        input.className = "oe-input";
        input.setAttribute("aria-label", "Jouw antwoord");
        input.placeholder = "Typ je antwoord…";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.setAttribute("autocapitalize", "off");
        if (input.tagName === "TEXTAREA") input.rows = 2;
        input.addEventListener("input", () => changed(input.value, !!E.normalize(input.value)));
        input.addEventListener("keydown", event => {
            if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
                event.preventDefault();
                submit();
            }
        });
        host.append(input);
    }
    const renderers = { choice, dialogue: choice, order, matching,
        translation: written, fill: written, correction: written, conjugation: written };
    Object.assign(E, { el, button, renderers });
})(window.OctunoLessons);
