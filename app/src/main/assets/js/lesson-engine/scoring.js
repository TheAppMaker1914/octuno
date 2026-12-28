/* Alle toetsvragen gebruiken dezelfde score; oefenen staat daar los van. */
(function (E) {
    "use strict";
    const textAnswers = value => Array.isArray(value) ? value : [value];
    function adapt(lesson) {
        const choices = (lesson.engine?.exam ? [] : lesson.questions || []).map((q, i) => ({
            id: "mc-" + i, type: "choice", prompt: q[0], options: q[1],
            correctIndex: q[2], explanation: q[3] || ""
        }));
        const written = lesson.engine?.exam ? [] : lesson.type === "checkpoint-test"
            ? (lesson.wordQuestions || []).map((w, i, all) => {
                const toItalian = i < Math.ceil(all.length / 2);
                // Woordenschat kan expliciet meerdere Nederlandse betekenissen geven.
                const expected = toItalian ? w.italian : w.dutch;
                const synonyms = !toItalian ? expected.split(/\s+(?:of|\/|\|)\s+/) : [expected];
                return { id: "word-" + i, type: "translation",
                    direction: toItalian ? "Nederlands → Italiaans" : "Italiaans → Nederlands",
                    prompt: toItalian ? w.dutch : w.italian,
                    accepted: [...new Set([expected, ...synonyms, ...(!toItalian ? (w.acceptedDutch || []) : [])])] };
            })
            : (lesson.translations || []).map((t, i) => ({
                id: "translation-" + i, type: "translation", prompt: t.prompt,
                direction: t.direction, allowTypo: t.allowTypo, accepted: t.accepted || textAnswers(t.answer),
                explanation: t.explanation || ""
            }));
        const practice = lesson.engine?.practice || [];
        const exam = lesson.engine?.exam || [...choices, ...written];
        if (!exam.length) throw new Error("Deze les heeft nog geen toetsopdrachten.");
        const ids = new Set();
        for (const q of [...practice, ...exam]) {
            E.validate(q);
            if (ids.has(q.id)) throw new Error("Dubbel opdracht-ID: " + q.id);
            ids.add(q.id);
        }
        return { practice, exam };
    }
    function points(q) { return q.type === "matching" ? q.pairs.length : 1; }
    function score(results, threshold, total) {
        const earned = results.reduce((sum, r) => sum + r.earned, 0);
        const answered = results.reduce((sum, r) => sum + r.total, 0);
        const percent = total ? Math.floor(earned * 1000 / total) / 10 : 0;
        return { earned, total, percent, answered,
            passed: total > 0 && answered === total && earned * 100 >= threshold * total };
    }
    class Session {
        constructor(lesson, threshold = 70) {
            const { practice, exam } = adapt(lesson);
            this.practice = practice;
            this.exam = exam;
            this.total = exam.reduce((s, q) => s + points(q), 0);
            this.threshold = threshold;
            this.phase = "theory";
            this.index = 0;
            this.results = [];
            this.current = null;
        }
        start() {
            if (this.phase !== "theory") return false;
            this.phase = this.practice.length ? "practice" : "ready";
            return true;
        }
        startExam() {
            if (this.phase !== "ready") return false;
            this.phase = "exam"; this.index = 0; this.current = null;
            return true;
        }
        get questions() { return this.phase === "practice" ? this.practice : this.exam; }
        get question() { return this.questions[this.index]; }
        submit(answer) {
            if (!["practice", "exam"].includes(this.phase) || !this.question || this.current) return null;
            this.current = { ...E.evaluate(this.question, answer), question: this.question };
            if (this.phase === "exam") this.results.push(this.current);
            return this.current;
        }
        next() {
            if (!["practice", "exam"].includes(this.phase) || !this.current) return false;
            this.index++; this.current = null;
            if (this.index === this.questions.length) {
                this.phase = this.phase === "practice" ? "ready" : "result";
                this.index = 0;
            }
            return true;
        }
        get score() { return score(this.results, this.threshold, this.total); }
    }
    Object.assign(E, { adapt, points, score, Session });
})(typeof window !== "undefined" ? window.OctunoLessons : globalThis.OctunoLessons);
