/* Coördineert theorie, oefenen, toets en resultaten. */
(function (E) {
    "use strict";
    const labels = {
        choice: "Meerkeuze", order: "Zinsopbouw", matching: "Woorden koppelen",
        translation: "Vertalen", fill: "Ontbrekend woord", correction: "Verbeter de fout",
        conjugation: "Werkwoord vervoegen", dialogue: "Gesprek"
    };
    function mount({ lesson, threshold, host, theory, onPass, onRetry, onNext, onBack, nextLabel, onPractice, onResult, guide }) {
        const el = E.el, button = E.button;
        host.replaceChildren();
        let session;
        try { session = new E.Session(lesson, threshold); }
        catch (error) {
            console.error(error);
            theory.classList.remove("hidden");
            host.append(el("h3", "Deze les kan nog niet worden geopend."),
                el("p", "De opdrachten moeten eerst gecontroleerd worden."),
                button("Terug naar lessen", onBack, "secondary"));
            return;
        }
        let saved = false;
        const format = number => number.toLocaleString("nl-NL");
        function heading(title, description) {
            host.append(el("h2", title), el("p", description, "oe-muted"));
        }
        function show(scroll = true) {
            host.replaceChildren();
            host.dataset.phase = session.phase;
            const canRead = session.phase === "theory";
            theory.classList.toggle("hidden", !canRead);
            if (session.phase === "theory") {
                heading("Klaar om te oefenen?", session.practice.length
                    ? "Lees eerst de theorie. Oefen daarna zonder dat fouten meetellen voor je score."
                    : "Lees eerst de uitleg. Daarna begint de toets. Ook schrijfopdrachten tellen mee.");
                host.append(button(session.practice.length ? "Start oefenen" : "Verder naar de toets", () => {
                    session.start(); show();
                }, "oe-primary"));
            } else if (session.phase === "ready") {
                heading("Start de eindtoets", "Beantwoord alle opdrachten. Je krijgt de uitleg en de score na afloop.");
                host.append(el("p", session.exam.length + " opdrachten · " + session.total + " punten · minimaal " + threshold + "% goed"),
                    el("p", "Iedere opdracht telt mee. Bij koppelen telt ieder woordpaar als één punt."),
                    el("p", "Een kleine typfout kan een half punt opleveren. Gebruik de juiste woorden en grammatica."),
                    button("Start eindtoets", () => { session.startExam(); show(); }, "oe-primary"),
                    button("Theorie opnieuw lezen", () => {
                        theory.classList.remove("hidden");
                        theory.scrollIntoView({ block: "start" });
                    }, "secondary oe-primary"));
            } else if (session.phase === "result") {
                const result = session.score;
                if (!saved) {
                    saved = true;
                    if (result.passed) onPass(result);
                    onResult?.(result,session.results);
                }
                heading(result.passed ? "Les behaald!" : "Nog even oefenen",
                    result.passed ? "Je hebt de benodigde score gehaald." :
                    "Je hebt minimaal " + threshold + "% nodig. Je eerdere voortgang blijft behouden.");
                const scoreBox = el("div", undefined, "oe-score " + (result.passed ? "oe-good" : "oe-bad"));
                scoreBox.append(el("strong", result.percent.toLocaleString("nl-NL") + "%"),
                    el("span", format(result.earned) + " van " + format(result.total) + " punten"));
                host.append(scoreBox);
                if(guide)host.append(guide(result.passed
                    ? lesson.isRiverFinal ? "Hoera! Je hebt de eindstad bereikt en deze rivier voltooid!"
                    : result.percent===100 ? "Wauw, helemaal foutloos! Daar mag je trots op zijn."
                    : "Goed gedaan! Je bent weer een stap verder op onze rivier."
                    : "Geef niet op! Bekijk je antwoorden en oefen de lastige opdrachten nog eens."));
                const review = el("div", undefined, "oe-review");
                review.append(el("h3", "Je antwoorden"));
                const wrong = session.results.filter(r => r.earned < r.total);
                if (!wrong.length) review.append(el("p", "Alles goed!"));
                session.results.forEach((r, i) => {
                    const detail = el("details", undefined, "oe-review-item");
                    if (r.earned < r.total) detail.open = true;
                    const summary = el("summary", (i + 1) + ". " + labels[r.question.type] + " · " +
                        format(r.earned) + "/" + format(r.total) + (r.earned === r.total ? " goed" : r.typo ? " punt · kleine typfout" : " punten"));
                    detail.append(summary, el("p", r.question.prompt, "oe-question"),
                        el("p", "Jouw antwoord: " + (r.entered || "—"), "oe-multiline"),
                        el("p", "Juiste antwoord(en): " + r.expected, "oe-multiline"));
                    if (r.typo) {
                        detail.classList.add("oe-typo");
                        detail.append(el("p", "Kleine typfout: 0,5 punt. Juiste spelling: " + r.typoCorrection));
                    }
                    if (r.question.explanation) detail.append(el("p", r.question.explanation));
                    review.append(detail);
                });
                host.append(review);
                const actions = el("div", undefined, "oe-actions");
                if (result.passed) actions.append(button(nextLabel, onNext, "oe-primary"));
                actions.append(button("Opnieuw proberen", onRetry, "secondary oe-primary"),
                    button("Naar lessenoverzicht", onBack, "secondary oe-primary"));
                host.append(actions);
            } else {
                const q = session.question;
                const practicing = session.phase === "practice";
                const head = el("div", undefined, "oe-step");
                head.append(el("span", practicing ? "Begeleid oefenen" : "Eindtoets"),
                    el("span", (session.index + 1) + " / " + session.questions.length));
                const bar = el("progress");
                bar.max = session.questions.length; bar.value = session.index;
                bar.setAttribute("aria-label", "Opdrachtvoortgang");
                host.append(head, bar);
                if (practicing) {
                    const theoryButton = button("Theorie bekijken", () => {
                        theory.classList.remove("hidden");
                        theory.scrollIntoView({ block: "start" });
                    }, "secondary oe-theory-button");
                    host.append(theoryButton);
                }
                host.append(el("p", labels[q.type] + (q.direction ? " · " + q.direction : "") +
                    (q.type === "matching" && !practicing ? " · " + q.pairs.length + " punten" : ""), "oe-type"));
                const question = el("h3", q.prompt, "oe-question");
                question.tabIndex = -1;
                const work = el("div", undefined, "oe-work");
                const feedback = el("div", undefined, "oe-feedback");
                feedback.setAttribute("role", "status");
                const actions = el("div", undefined, "oe-actions");
                let answer, ready = false;
                const changed = (v, valid) => { answer = v; ready = valid; check.disabled = !valid; };
                const check = button(practicing ? "Controleer antwoord" : "Antwoord vastleggen", () => {
                    if (!ready || session.current) return;
                    // Verberg eventueel geopend theorieblad voordat de toets wordt beoordeeld.
                    if (!practicing) theory.classList.add("hidden");
                    const r = session.submit(answer);
                    if (!r) return;
                    bar.value = session.index + 1;
                    work.querySelectorAll("button,input,textarea").forEach(n => n.disabled = true);
                    if (practicing) {
                        onPractice?.(r);
                        if(guide)feedback.append(guide(r.earned===r.total?"Helemaal goed!":r.typo?"Bijna! Let nog even op de spelling.":"Dat geeft niet. Kijk naar het juiste antwoord en probeer het straks opnieuw."));
                        feedback.classList.add(r.earned === r.total ? "oe-good" : r.typo ? "oe-typo" : "oe-bad");
                        feedback.append(el("strong", r.earned === r.total ? "Goed gedaan!" : r.typo ? "Bijna goed! Kleine typfout." : "Nog niet helemaal goed."),
                            el("p", "Juiste antwoord(en): " + r.expected, "oe-multiline"));
                        if (r.typo) feedback.append(el("p", "Juiste spelling: " + r.typoCorrection + ". In de eindtoets levert dit 0,5 punt op."));
                        if (q.explanation) feedback.append(el("p", q.explanation));
                    } else { feedback.append(el("p", "Antwoord opgeslagen.")); }
                    check.hidden = true; next.hidden = false;
                    next.focus({ preventScroll: true });
                    feedback.scrollIntoView({ block: "nearest" });
                }, "oe-primary");
                check.disabled = true;
                const next = button(session.index === session.questions.length - 1
                    ? (practicing ? "Verder naar de toets" : "Bekijk resultaat") : "Volgende opdracht", () => {
                    if (session.next()) show();
                }, "oe-primary");
                next.hidden = true;
                actions.append(check, next);
                host.append(question, work, feedback, actions);
                E.renderers[q.type](q, work, changed, () => { if (!check.disabled && !check.hidden) check.click(); });
            }
            if (scroll) host.scrollIntoView({ block: "start", behavior: "auto" });
        }
        show(false);
    }
    E.mount = mount;
})(window.OctunoLessons);
