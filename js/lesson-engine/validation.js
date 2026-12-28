/* Octuno – taalneutrale antwoordcontrole. Geen internet of externe libraries. */
(function (root) {
    "use strict";
    const E = root.OctunoLessons = root.OctunoLessons || {};
    const shuffle = (items, random = Math.random) => {
        const copy = items.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };
    // Houd accenten en apostroffen betekenisvol (bijv. e ≠ è, un'amica).
    // Negeer hoofdletters, gewone leestekens en extra spaties.
    function normalize(value) {
        return String(value ?? "").normalize("NFC").toLowerCase()
            .replace(/[’‘ʼ]/g, "'").replace(/[.,!?;:¿¡]/g, " ")
            .replace(/\s+'/g, "'")
            // Houd de woordgrens na po' behouden; voeg alleen bekende
            // Italiaanse elisievoorvoegsels met een volgende letter samen.
            .replace(/(^|\s)([ldmtns]|un|all|dell|nell|sull|dall|coll|quest|quell)'\s+(?=\p{L})/gu, "$1$2'")
            .replace(/\s+/g, " ").trim();
    }
    const arr = value => Array.isArray(value) ? value : [value];
    function matches(value, alternatives) {
        const entered = normalize(value);
        return entered.length > 0 && arr(alternatives).some(a => normalize(a) === entered);
    }
    const writtenTypes = ["translation", "fill", "correction", "conjugation"];
    // Een beperkte offline spellingcontrole: één afwijkend woord per antwoord,
    // met één letter toegevoegd, vergeten, vervangen of omgewisseld.
    // Verkeerde cijfers, woordvolgorde, zeer korte woorden en
    // gewijzigde eindklinkers die grammatica kunnen wijzigen zijn beschermd.
    function typoWord(entered, expected) {
        if (entered === expected || !/^[\p{L}']+$/u.test(entered) || !/^[\p{L}']+$/u.test(expected)) return false;
        const a = Array.from(entered), b = Array.from(expected);
        if (Math.abs(a.length - b.length) > 1) return false;
        if (a.length === b.length) {
            const diff = a.map((char,i) => char !== b[i] ? i : -1).filter(i => i !== -1);
            // Opeenvolgende letters per ongeluk omgedraaid (bijv. ter → tre).
            if (diff.length === 2 && b.length >= 3 && diff[1] === diff[0] + 1 &&
                a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]) return true;
            if (diff.length !== 1 || b.length < 4) return false;
            const i = diff[0];
            // Een andere eindklinker kan een echte grammaticale fout zijn
            // (bijvoorbeeld parlo/parla). Een accent op dezelfde letter is
            // bij langere woorden wel een kleine spelfout.
            const base = c => c.normalize("NFD").replace(/\p{M}/gu, "");
            if (i === b.length - 1 && /[aeiou]/.test(base(a[i])) &&
                /[aeiou]/.test(base(b[i])) && base(a[i]) !== base(b[i])) return false;
            return true;
        }
        // Eén vergeten of extra letter/apostrof; bescherm korte woorden.
        if (b.length < 4 || a.length < 3) return false;
        const longer = a.length > b.length ? a : b;
        const shorter = a.length > b.length ? b : a;
        let i=0;
        while(i < shorter.length && longer[i] === shorter[i]) i++;
        return longer.slice(i+1).join("") === shorter.slice(i).join("");
    }
    function smallTypo(entered, expected) {
        const a = normalize(entered).split(" "), b = normalize(expected).split(" ");
        if (a.length !== b.length) return false;
        const differences = a.map((word,i) => word !== b[i] ? i : -1).filter(i=>i !== -1);
        return differences.length === 1 && typoWord(a[differences[0]], b[differences[0]]);
    }
    // Een ontbrekende/extra grammaticale -s in het Engels verandert
    // enkelvoud of persoonsvorm. Behoud halfpunten voor echte typefouten.
    function englishSuffixError(entered,expected) {
        const a=normalize(entered).split(" "),b=normalize(expected).split(" ");
        if(a.length!==b.length)return false;
        return a.some((word,i)=>{
            const other=b[i];
            const longer=word.length>other.length?word:other,shorter=word.length>other.length?other:word;
            return /[a-z][^s]s$/i.test(longer)&&longer===shorter+"s";
        });
    }
    const types = ["choice", "order", "matching", "translation", "fill", "correction", "conjugation", "dialogue"];
    function validate(q) {
        const fail = msg => { throw new Error("Ongeldige opdracht (" + (q?.id || "?") + "): " + msg); };
        const strings = values => Array.isArray(values) && values.length > 0 &&
            values.every(x => typeof x === "string" && x.trim());
        if (!q || !types.includes(q.type) || !q.id || !q.prompt) fail("type, id of vraag ontbreekt");
        if (q.type === "choice" || q.type === "dialogue") {
            if (!strings(q.options) || q.options.length < 2 ||
                new Set(q.options.map(normalize)).size !== q.options.length ||
                !Number.isInteger(q.correctIndex) || !q.options[q.correctIndex]) fail("antwoordopties");
        } else if (q.type === "order") {
            if (!strings(q.tokens) || !strings(q.accepted)) fail("woordtegels/antwoord");
            for (const answer of q.accepted) {
                const remaining = q.tokens.map(normalize);
                for (const token of normalize(answer).split(" ")) {
                    const i = remaining.indexOf(token);
                    if (i < 0) fail("antwoord kan niet met de tegels worden gevormd");
                    remaining.splice(i, 1);
                }
                if (remaining.length) fail("gebruik alle tegels in het antwoord");
            }
        } else if (q.type === "matching") {
            if (!Array.isArray(q.pairs) || q.pairs.length < 2 ||
                !q.pairs.every(p => strings(p) && p.length === 2) ||
                [0, 1].some(i => new Set(q.pairs.map(p => normalize(p[i]))).size !== q.pairs.length)) fail("ontbrekende of dubbele woorden");
        } else if (!strings(q.accepted)) fail("geen aanvaard antwoord");
        return q;
    }
    function evaluate(q, answer) {
        if (q.type === "choice" || q.type === "dialogue") {
            return { earned: answer === q.correctIndex ? 1 : 0, total: 1,
                entered: q.options[answer] ?? "", expected: q.options[q.correctIndex] };
        }
        if (q.type === "matching") {
            const rows = q.pairs.map(([left, right], i) => ({
                left, entered: Number.isInteger(answer?.[i]) ? (q.pairs[answer[i]]?.[1] ?? "") : "",
                expected: right, correct: answer?.[i] === i
            }));
            return { earned: rows.filter(r => r.correct).length, total: rows.length,
                entered: rows.map(r => r.left + " → " + (r.entered || "—")).join("\n"),
                expected: rows.map(r => r.left + " → " + r.expected).join("\n"), rows };
        }
        const entered = q.type === "order" ? (Array.isArray(answer) ? answer.join(" ") : "") : String(answer ?? "");
        const exact = matches(entered, q.accepted);
        const typo = !exact && writtenTypes.includes(q.type) && q.allowTypo !== false &&
            !(q.typoReject || []).some(w => normalize(w) === normalize(entered)) &&
            arr(q.accepted).find(a => smallTypo(entered, a) &&
                !(q.answerLanguage==="en" && englishSuffixError(entered,a)));
        return { earned: exact ? 1 : typo ? 0.5 : 0, total: 1, entered,
            expected: q.accepted.join(" / "), typo: !!typo, typoCorrection: typo || null };
    }
    Object.assign(E, { shuffle, normalize, validate, evaluate, smallTypo, types });
})(typeof window !== "undefined" ? window : globalThis);
