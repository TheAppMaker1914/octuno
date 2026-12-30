// ========================================
// OCTUNO - ONTWIKKELAARSMODUS
// ========================================

// Alleen de geautomatiseerde testfixture kan deze constante vervangen.
const OCTUNO_TEST_MODE = false;
const lessons = window.lessons;

const courses = window.OctunoCourses;
const LANGUAGE_KEY = "octuno_active_language_v1";
let activeLanguage = "it";
let activeCourse = courses.it;
let config = activeCourse.config;

function getLessonVocabulary(groupLessons) {
    const vocabulary = [];
    const byTarget = new Map(), E=window.OctunoLessons, N=E.normalize;
    function addWord(targetText,dutch,acceptedDutch=[],acceptedTarget=[],allowPhrase=false) {
        targetText=(targetText||"").trim().replace(/[.!?]+$/,"");
        const number=(dutch||"").trim().match(/^(\d+)\s*[–—-]\s*/)?.[1];
        dutch=(dutch||"").trim().replace(/^\d+\s*[–—-]\s*/,"").replace(/[.!?]+$/,"");
        if(!targetText||!dutch||(!allowPhrase&&/\s/.test(targetText))||targetText.length>55||dutch.length>85)return;
        const alternatives=[dutch,...acceptedDutch,...(number?[number]:[])];
        const existing=byTarget.get(N(targetText));
        if(existing){
            existing.acceptedDutch=[...new Set([...existing.acceptedDutch,...alternatives])];
            existing.acceptedTarget=[...new Set([...existing.acceptedTarget,...acceptedTarget])];
        } else {
            const word={targetText,dutch,acceptedDutch:[...new Set(alternatives)],acceptedTarget:[...new Set([targetText,...acceptedTarget])]};
            byTarget.set(N(targetText),word);vocabulary.push(word);
        }
    }
    for(const lesson of groupLessons){
        // Voor alle vernieuwde lessen: de expliciet behandelde woorden.
        if(lesson.planWords){
            for(const r of lesson.planWords){
                if(N(r.it).split(" ").length<=5)
                    addWord(r.it,r.nl,E.vocabVariants(r,"nl"),E.vocabVariants(r,"it"),true);
            }
            continue;
        }
        // De handgemaakte eerste les houdt zijn cijfer- en woordenschat.
        const holder=document.createElement("div");
        holder.innerHTML=lesson.content||"";
        for(const word of holder.querySelectorAll(".word")){
            const it=word.querySelector(".italian")||word.querySelector("b, strong");
            const nl=word.querySelector(".translation");
            if(it&&nl)addWord(it.textContent,nl.textContent);
            else{
                const parts=word.textContent.replace(/\s+/g," ").trim().split(/\s+[–—]\s+/);
                if(parts.length>=3)addWord(parts[0],parts.slice(2).join(" "));
            }
        }
    }
    return vocabulary;
}

function sourceQuestions(lesson,stage) {
    const list=lesson.engine?.[stage];
    if(!Array.isArray(list))throw new Error("Lesplan ontbreekt: "+lesson.id);
    return list;
}
function cloneQuestion(q,id) {
    if(!q)throw new Error("Ontbrekende herhalingsvraag: "+id);
    return {...q,id};
}
function questionKeys(q) {
    const N=window.OctunoLessons.normalize;
    if(q.material)return q.material.flatMap(r=>["target:"+N(r.target??r.it),"nl:"+N(r.nl)]);
    if(q.pairs)return q.pairs.flatMap(([it,nl])=>["target:"+N(it),"nl:"+N(nl)]);
    // Les 1 is handgemaakt: gebruik de vraag en antwoordtekst als
    // extra vangnet zonder haar inhoud te wijzigen.
    return ["prompt:"+N(q.prompt),"answer:"+N(q.accepted?.[0]??q.options?.[q.correctIndex]??"")];
}
function pickDistinct(qs,used,index=0) {
    if(!qs.length)throw new Error("Geen passende herhalingsvraag");
    const start=index%qs.length;
    const rotated=[...qs.slice(start),...qs.slice(0,start)];
    const q=rotated.find(q=>questionKeys(q).every(k=>!used.has(k)))||rotated[0];
    for(const k of questionKeys(q))used.add(k);
    return q;
}
function questionOf(lesson,types,index=0,stage="exam",used=new Set()) {
    return pickDistinct(sourceQuestions(lesson,stage).filter(q=>types.includes(q.type)),used,index);
}
function reviewTranslation(lesson,index,used) {
    const pool=lesson.reviewTranslations||lesson.translations.map(t=>({type:"translation",prompt:t.prompt,accepted:t.accepted||[t.answer],direction:t.direction,explanation:t.explanation||""}));
    return pickDistinct([...pool,...sourceQuestions(lesson,"exam").filter(q=>q.type==="translation")],used,index);
}

function sentenceQuestions(lesson, toTarget) {
    const pool=[...(lesson.reviewTranslations||[]),...sourceQuestions(lesson,"exam")];
    return pool.filter(q=>q.type==="translation" &&
        q.prompt.startsWith("Vertaal de volledige zin of uitdrukking") &&
        (!!q.direction?.startsWith("Nederlands →")===toTarget));
}
function summaryEscape(text) {
    return String(text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
function createQuickLessonSummary(lesson) {
    const holder = document.createElement("div");
    holder.innerHTML = lesson.content || "";

    const headings = [...holder.querySelectorAll("h3")]
        .map(node => node.textContent.trim())
        .filter(Boolean)
        .slice(0, 3);
    const explanations = [...holder.querySelectorAll("p")]
        .map(node => node.textContent.replace(/\s+/g, " ").trim())
        .filter(text => text.length > 25)
        .slice(0, 2);

    const words=getLessonVocabulary([lesson]);
    const sample=words.length ? Array.from({length:Math.min(3,words.length)},(_,i)=>words[Math.floor((i+0.5)*words.length/Math.min(3,words.length))]) : [];
    const example=sourceQuestions(lesson,"exam").find(q=>q.type==="order");
    const examplePair=example?.material?.[0];
    const exampleText=examplePair ? (examplePair.target??examplePair.it)+" — "+examplePair.nl :
        example?.accepted?.[0] ? example.accepted[0] : "";
    return `
        <div class="review-summary-item">
            <h4>${lesson.title}</h4>
            ${headings.length ? `<p><strong>Onderwerpen:</strong> ${headings.join(" · ")}</p>` : ""}
            ${lesson.planRule ? `<p>${summaryEscape(lesson.planRule)}</p>` : explanations.map(text => `<p>${summaryEscape(text)}</p>`).join("")}
            ${sample.length ? `<p><strong>Onthoud:</strong> ${sample.map(w=>summaryEscape(w.targetText)+" = "+summaryEscape(w.dutch)).join(" · ")}</p>` : ""}
            ${exampleText ? `<p><strong>Voorbeeld:</strong> ${summaryEscape(exampleText)}</p>` : ""}
        </div>
    `;
}

function createReviewLesson(groupLessons, groupNumber,config) {
    const firstLessonNumber=(groupNumber-1)*config.lessonsPerCheckpoint+1;
    const lastLessonNumber=firstLessonNumber+groupLessons.length-1;
    const practice=[],exam=[],used=new Set();
    for(const [i,l] of groupLessons.entries()){
        exam.push(cloneQuestion(questionOf(l,["choice","dialogue"],0,"exam",used),"rev-a"+i));
        exam.push(cloneQuestion(questionOf(l,i%2?["fill","conjugation","correction"]:["order"],0,"exam",used),"rev-b"+i));
    }
    for(const [i,l] of groupLessons.entries())exam.push(cloneQuestion(reviewTranslation(l,i%2,used),"rev-t"+i));
    exam.push(cloneQuestion(reviewTranslation(groupLessons[0],1,used),"rev-extra"));
    for(const [i,l] of groupLessons.entries())practice.push(cloneQuestion(questionOf(l,["matching","fill","conjugation","correction","order"],i,"practice",used),"rev-p"+i));
    const extraTypes=[["choice","dialogue"],["translation"],["order"]];
    for(const [i,index] of [0,2,4].entries()){
        const l=groupLessons[index];
        if(!l)continue;
        const pool=i===1 ? [...sentenceQuestions(l,true),...sentenceQuestions(l,false)] :
            [...sourceQuestions(l,"practice"),...sourceQuestions(l,"exam")].filter(q=>extraTypes[i].includes(q.type));
        const fallback=sourceQuestions(l,"exam").filter(q=>extraTypes[i].includes(q.type));
        practice.push(cloneQuestion(pickDistinct(pool.length?pool:fallback,used,i),"rev-extra-p"+i));
    }
    const quickSummary=groupLessons.map((l,i)=>`<div class="review-summary-item"><p class="small"><strong>Les ${firstLessonNumber+i}</strong></p>${createQuickLessonSummary(l)}</div>`).join("");
    const recap=groupLessons.map((l,i)=>`<details><summary><strong>Les ${firstLessonNumber+i}: ${l.title}</strong></summary>${l.content||""}</details>`).join("");
    return {
        id:config.language+"-review-"+groupNumber,type:"review",
        title:`Samenvatting ${groupNumber}: les ${firstLessonNumber} t/m ${lastLessonNumber}`,
        topic:`Herhaling van les ${firstLessonNumber} tot en met ${lastLessonNumber}`,
        content:`<h3>Tijd om te herhalen!</h3><p>Herhaal de regels uit de afgelopen vijf lessen en bekijk indien nodig de volledige uitleg.</p>
            <div class="review-summary">${quickSummary}</div>
            <details class="full-review-details"><summary><strong>Bekijk de volledige lesuitleg</strong></summary>${recap}</details>
            <h3>Oefenen en toepassen</h3><p>8 begeleide opdrachten met uitleg en feedback, daarna 10 gemengde opdrachten en 6 vertaalopdrachten. Je hebt minimaal ${config.passPercent}% nodig over alle 16 punten samen.</p>`,
        engine:{practice,exam}
    };
}

function createCheckpointTest(groupLessons,groupNumber,config,languageName) {
    const E=window.OctunoLessons,N=E.normalize;
    const firstLessonNumber=(groupNumber-1)*config.lessonsPerCheckpoint+1;
    const lastLessonNumber=firstLessonNumber+groupLessons.length-1;
    const exam=[],used=new Set();
    for(const [i,l] of groupLessons.entries()){
        // Wissel zinsbouw af met volledige zinsvertalingen in beide richtingen.
        // Eén herkenningsvraag en één toepassingsvraag blijven per les behouden.
        exam.push(cloneQuestion(questionOf(l,["choice","dialogue"],1,"exam",used),"cp-a"+i));
        const orders=sourceQuestions(l,"exam").filter(q=>q.type==="order");
        const direction=i%5===1?true:i%5===3?false:null;
        const sentences=direction===null?[]:sentenceQuestions(l,direction);
        exam.push(cloneQuestion(pickDistinct(sentences.length?sentences:orders,used,1),"cp-b"+i));
        exam.push(cloneQuestion(questionOf(l,["fill","conjugation","correction"],1,"exam",used),"cp-c"+i));
    }
    const vocabulary=getLessonVocabulary(groupLessons);
    // Vermijd dubbele Nederlandse aanwijzingen, tenzij de varianten zijn
    // samengevoegd. Kies daarna gelijkmatig verspreid over de hele groep.
    const distinct=[],byDutch=new Map();
    for(const w of vocabulary){
        const k=N(w.dutch);
        if(byDutch.has(k)){
            const first=byDutch.get(k);first.acceptedTarget=[...new Set([...first.acceptedTarget,...w.acceptedTarget])];
        }else{const entry={...w};byDutch.set(k,entry);distinct.push(entry);}
    }
    const unused=distinct.filter(w=>!used.has("target:"+N(w.targetText))&&!used.has("nl:"+N(w.dutch)));
    const bank=unused.length>=10?unused:distinct;
    const count=Math.min(10,bank.length);
    const wordQuestions=Array.from({length:count},(_,i)=>bank[Math.floor((i+0.5)*bank.length/count)]);
    for(const [i,w] of wordQuestions.entries()){
        const toTarget=i<Math.ceil(count/2);
        exam.push({id:"cp-word"+i,type:"translation",
            direction:toTarget?"Nederlands → "+languageName:languageName+" → Nederlands",
            prompt:"Vertaal het woord of de korte uitdrukking:\n"+(toTarget?w.dutch:w.targetText),
            accepted:toTarget?w.acceptedTarget:w.acceptedDutch,
            answerLanguage:toTarget?config.language:"nl",
            explanation:w.targetText+" betekent: "+w.dutch,material:[config.language==="it"?{it:w.targetText,nl:w.dutch}:{target:w.targetText,nl:w.dutch,language:config.language}]});
    }
    const mixed=groupLessons.length*3;
    return {
        id:config.language+"-checkpoint-"+groupNumber,type:"checkpoint-test",
        title:`Toets ${groupNumber}: les ${firstLessonNumber} t/m ${lastLessonNumber}`,
        topic:`Toets over les ${firstLessonNumber} tot en met ${lastLessonNumber}`,
        content:`<h3>Tijd voor de Brugwachtersproef!</h3><p>Deze toets gaat over de afgelopen vijf lessen.</p>
            <ul><li>${mixed} gemengde opdrachten (onder andere zinsbouw, grammatica en zinsvertalingen)</li><li>${Math.ceil(count/2)} woordvertalingen Nederlands → ${languageName}</li>
            <li>${Math.floor(count/2)} woordvertalingen ${languageName} → Nederlands</li></ul>
            <p>Je krijgt één eindscore over alle ${exam.length} punten. Je moet minimaal ${config.passPercent}% goed hebben.</p>`,
        engine:{practice:[],exam},wordQuestions
    };
}

function compileCourse(course) {
    const config=course.config;
    const lessonById = new Map(course.lessons.map(l=>[l.id,l]));
    const expandedLessons = [];
    const routes = config.rivers.map(river => {
        const route = [];
        const available = [];
        for (const id of river.lessonIds) {
            if (!lessonById.has(id)) {
                console.error("Les ontbreekt:", id);
                break;
            }
            available.push(lessonById.get(id));
        }
        const size = config.lessonsPerCheckpoint;
        for (let start = 0; start < available.length; start += size) {
            const group = available.slice(start, start + size);
            route.push(...group.map(lesson => ({ ...lesson, riverId: river.id })));
            if (group.length !== size) continue;
            const n = Math.floor(start / size) + 1;
            const review = createReviewLesson(group, n,config);
            route.push({ ...review, riverId: river.id,
                id: `${config.language}-${river.id}-review-${n}`, title: `Taalhaven ${n}` });
            const test = createCheckpointTest(group, n,config,course.name);
            route.push({ ...test, riverId: river.id,
                id: `${config.language}-${river.id}-checkpoint-${n}`, title: `Brugwachtersproef ${n}` });
        }
        if (available.length>0 && available.length === river.targetLessons) {
            const final = createCheckpointTest(available, 1,config,course.name);
            final.content = `<h3>Grote rivierproef</h3><p>Deze proef gaat over de volledige ${river.name}.</p><p>${available.length*3} gemengde opdrachten (ook volledige zinsvertalingen) en ${final.wordQuestions.length} woordvertalingen. Je hebt minimaal ${config.passPercent}% nodig.</p>`;
            route.push({ ...final, riverId: river.id, id: `${config.language}-${river.id}-final`,
                title: "Grote rivierproef", topic: `Eindproef van de ${river.name}`, isRiverFinal: true });
        }
        expandedLessons.push(...route);
        return { ...river, route, availableCount: available.length };
    });
    return {lessons:expandedLessons, routes};
}
const compiledCourses=Object.create(null);
function compiledCourse(id){
    return compiledCourses[id]||(compiledCourses[id]=compileCourse(courses[id]));
}
// Verwachte ID's zijn afleidbaar uit de cursusconfiguratie, zonder alle
// oefenmaterialen voor zeven talen tegelijk in het geheugen op te bouwen.
function courseIds(course){
    const ids=new Set();
    for(const river of course.config.rivers){
        const list=river.lessonIds,size=course.config.lessonsPerCheckpoint;
        list.forEach(id=>ids.add(id));
        for(let n=1;n<=Math.floor(list.length/size);n++){
            ids.add(course.id+"-"+river.id+"-review-"+n);
            ids.add(course.id+"-"+river.id+"-checkpoint-"+n);
        }
        if(list.length&&list.length===river.targetLessons)ids.add(course.id+"-"+river.id+"-final");
    }
    return ids;
}
const riverRoutes = [];

function riverFinished(id) {
    const river = riverRoutes.find(r => r.id === id);
    return !!river && river.route.some(l => l.isRiverFinal && completedLessons.includes(lessons.indexOf(l)));
}
function riverUnlocked(river) {
    if (!river || river.availableCount===0) return false;
    if (OCTUNO_TEST_MODE) return true;
    return !river.requiredRiver || riverFinished(river.requiredRiver);
}
function getNextLessonIndex(index) {
    return lessons[index + 1] && lessons[index + 1].riverId === lessons[index]?.riverId ? index + 1 : -1;
}

function getLessonDisplayLabel(index) {
    const lesson = lessons[index];
    if (!lesson) return "Onderdeel";

    return lesson.title || "Onderdeel";
}

function getLessonDisplayTitle(index) {
    return getLessonDisplayLabel(index);
}

// ========================================
// INSTELLINGEN EN VOORTGANG
// ========================================

let PASS_PERCENT = config.passPercent;
let STORAGE_KEY = "octuno_it_progress_v1";

let currentLesson = 0;
let completedLessons = [];
let courseScrollPosition = 0;
let activeAppPage = "home";

function getProgressIds(language) {
    try {
        const saved=localStorage.getItem("octuno_"+language+"_progress_v1");
        const values=saved?JSON.parse(saved):[];
        return Array.isArray(values)?values:[];
    } catch (error) {
        console.error("Voortgang laden mislukt:", error);
        return [];
    }
}

function loadProgress() {
    const savedIds=getProgressIds(activeLanguage);
    completedLessons=lessons.map((lesson,index)=>savedIds.includes(lesson.id)?index:-1).filter(index=>index!==-1);
}

function getSavedLanguage() {
    try {
        const saved=localStorage.getItem(LANGUAGE_KEY);
        return Object.prototype.hasOwnProperty.call(courses,saved)?saved:null;
    } catch { return null; }
}

function setCourse(id) {
    if(!Object.prototype.hasOwnProperty.call(courses,id))return false;
    activeLanguage=id;
    activeCourse=courses[id];
    config=activeCourse.config;
    PASS_PERCENT=config.passPercent;
    STORAGE_KEY="octuno_"+id+"_progress_v1";
    lessons.splice(0,lessons.length,...compiledCourse(id).lessons);
    riverRoutes.splice(0,riverRoutes.length,...compiledCourse(id).routes);
    currentLesson=-1;
    courseScrollPosition=0;
    window.octunoActiveRiver="basic";
    loadProgress();
    return true;
}

function selectLanguage(id) {
    if(!Object.prototype.hasOwnProperty.call(courses,id))return;
    if(activeLanguage!==id){
        setCourse(id);
        // Verwijder enige oude opdracht-UI/callbacks voordat de nieuwe
        // taal wordt getoond. De kaart is ook taalgebonden.
        document.getElementById("lessonEngine").replaceChildren();
        document.getElementById("lessonContent").replaceChildren();
        if(typeof window.octunoResetRiverForLanguage==="function")window.octunoResetRiverForLanguage();
    }
    try {localStorage.setItem(LANGUAGE_KEY,id);} catch {}
    updateHomeProgress();
    renderLessons();
    showPage("home");
}

function updateLanguageHeader(page) {
    const choosing=page==="languages";
    document.body.classList.remove(...Object.values(courses).map(c=>c.worldClass),"world-chooser");
    document.body.classList.add(choosing?"world-chooser":activeCourse.worldClass);
    const logo=document.getElementById("worldLogo");
    logo.src=choosing?"assets/branding/logo.png":activeCourse.logo;
    document.getElementById("welcomeMascot").src=activeCourse.mascot;
    const banner=document.getElementById("languageBanner");
    banner.replaceChildren();
    if(!choosing){
        const flag=document.createElement("img");
        flag.src=activeCourse.flag; flag.alt="";
        banner.append(flag);
    }
    const label=document.createElement("span");
    label.textContent=choosing?"Talen":activeCourse.nativeName;
    banner.append(label);
    document.getElementById("worldSubtitle").textContent=choosing?"Kies jouw taalavontuur":"Leer stap voor stap "+activeCourse.name;
    document.getElementById("welcomeTitle").textContent=activeCourse.welcome;
    const preview=!!activeCourse.previewOnly;
    document.getElementById("homeWelcome").textContent=preview?
        "Welkom in de nieuwe taalwereld "+activeCourse.name+"!": "Welkom bij jouw persoonlijke cursus "+activeCourse.name+".";
    document.getElementById("homeCourseButton").textContent=preview?"Bekijk de rivieren":"Verder leren";
    document.getElementById("courseHeading").textContent=(preview?"Jouw rivieren · ":"Jouw lessen · ")+activeCourse.name;
    document.getElementById("courseInstructions").textContent=preview?
        "Kies een rivier met de knop ↔ Rivieren om de landschappen te bekijken.":
        "Volg de lessen op volgorde om nieuwe lessen vrij te spelen.";
    document.getElementById("progressHeading").textContent="Mijn voortgang · "+activeCourse.name;
    const message=preview?"Kijkversie: alle vier rivieren zijn alvast te ontdekken. De lessen, Taalhavens en proeven volgen later.":"Nieuwe cursus in testfase: alle vier rivieren zijn speelbaar. Meld gerust onduidelijkheden of vertaalfouten via Feedback.";
    for(const id of ["homeCourseNotice","courseNotice"]){
        const notice=document.getElementById(id);
        notice.textContent=activeCourse.partial?message:"";
        notice.classList.toggle("hidden",!activeCourse.partial);
    }
}

function renderLanguages() {
    const list=document.getElementById("languageList");
    list.replaceChildren();
    for(const course of Object.values(courses)){
        const valid=courseIds(course);
        const count=course.id===activeLanguage?completedLessons.length:
            new Set(getProgressIds(course.id).filter(id=>valid.has(id))).size;
        const button=document.createElement("button");
        button.type="button"; button.className="oe-language-choice";
        button.setAttribute("aria-label",course.name+" kiezen");
        button.setAttribute("aria-pressed",String(course.id===activeLanguage));
        const flag=document.createElement("img");
        flag.src=course.flag; flag.alt=""; flag.className="oe-language-flag";
        const text=document.createElement("div"); text.className="oe-language-choice-text";
        const name=document.createElement("strong"); name.textContent=course.name;
        const desc=document.createElement("span"); desc.textContent=course.description;
        const progress=document.createElement("span"); progress.textContent=course.previewOnly?"Landschappen bekijken · lessen volgen":count+" van "+valid.size+" beschikbare onderdelen afgerond";
        text.append(name,desc,progress);
        const arrow=document.createElement("span"); arrow.className="oe-language-arrow"; arrow.textContent="›";arrow.setAttribute("aria-hidden","true");
        button.append(flag,text,arrow);
        button.addEventListener("click",()=>selectLanguage(course.id));
        list.append(button);
    }
}

function saveProgress() {
    const completedIds = completedLessons
        .map(index => lessons[index]?.id)
        .filter(Boolean);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...new Set(completedIds)])
    );
}



function isUnlocked(index) {
    const lesson = lessons[index];
    if (!lesson) return false;
    if (OCTUNO_TEST_MODE) return true;
    const river = riverRoutes.find(r => r.id === lesson.riverId);
    if (!river || !riverUnlocked(river)) return false;
    if (completedLessons.includes(index)) return true;
    const position = river.route.indexOf(lesson);
    return position === 0 || (position > 0 && completedLessons.includes(lessons.indexOf(river.route[position - 1])));
}

// ========================================
// PAGINA'S WISSELEN
// ========================================

function showPage(page) {
    const pages = ["home", "course", "progress", "lessonPage", "languages", "dictionary", "practice", "settings"];
    if(!pages.includes(page))return;

    if (activeAppPage === "course" && page !== "course") {
        courseScrollPosition = window.scrollY;
    }
    activeAppPage = page;
    updateLanguageHeader(page);
    document.body.classList.toggle("oe-in-lesson", page === "lessonPage" || page === "practice" || page === "settings" || page === "dictionary");

    pages.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.toggle("hidden", id !== page);
        }
    });

    // Actieve menuknop markeren
    const activePage = page === "lessonPage" ? "course" : ["dictionary","practice","settings"].includes(page)?"home":page;

    document.querySelectorAll(".pixel-nav button").forEach(button => {
        const isActive = button.getAttribute("onclick") ===
            "showPage('" + activePage + "')";

        button.classList.toggle("active", isActive);
    });

    if (page === "languages") renderLanguages();

    if (page === "progress") {
        renderProgress();
    }

    window.OctunoBeta.page(page);

    if (page === "course") {
        renderLessons();

        requestAnimationFrame(() => {
            window.scrollTo(0, courseScrollPosition);
        });
    } else {
        window.scrollTo(0, 0);
    }
}

function backToCourse() {
    showPage("course");
}

function backToHome() {
    showPage("home");
}


// ========================================
// LESSENOVERZICHT
// ========================================

function renderLessons() {
        if (typeof updateRiverMap === "function") {
        updateRiverMap();
    }
    const list = document.getElementById("lessonList");
    if (!list) return;

    list.innerHTML = "";

    riverRoutes.forEach(river => {
        const heading = document.createElement("h2");
        heading.textContent = river.name;
        heading.style.borderLeft = `6px solid ${river.color}`;
        heading.style.paddingLeft = "10px";
        list.appendChild(heading);
        const info = document.createElement("p");
        const done = river.route.filter(l => completedLessons.includes(lessons.indexOf(l))).length;
        info.textContent = river.availableCount===0 ? "In ontwikkeling · Lessen volgen" :
            `${river.availableCount}/${river.targetLessons} lessen beschikbaar · ${done}/${river.route.length} onderdelen afgerond` + (!riverUnlocked(river) ? " · Eerst de Basisrivier voltooien" : "") + (river.availableCount < river.targetLessons ? " · Meer lessen volgen" : "");
        list.appendChild(info);
        river.route.forEach(lesson => {
        const index = lessons.indexOf(lesson);
        const unlocked = isUnlocked(index);
        const completed = completedLessons.includes(index);

        const item = document.createElement("div");
        item.className = "lesson-item";

        if (!unlocked) {
            item.classList.add("locked");
        }

        // Bepaal het juiste pixel-art icoontje

        const displayTitle = getLessonDisplayTitle(index);
        const isReview = lesson.type === "review";
        const isTest = lesson.type === "checkpoint-test";

        let iconFile = "lesson.png";

        if (!unlocked) {
            iconFile = "lesson-locked.png";
        } else if (completed) {
            iconFile = "lesson-complete.png";
        } else if (isReview) {
            iconFile = "review.png";
        } else if (isTest) {
            iconFile = "test.png";
        }

        // Maak het icoontje

        const icon = document.createElement("img");
        icon.src = "assets/icons/" + iconFile;
        icon.className = "lesson-icon";
        icon.alt = completed && unlocked
            ? "Afgerond"
            : unlocked
                ? "Beschikbaar"
                : "Vergrendeld";

        // Informatie over de les

        const information = document.createElement("div");
        information.className = "lesson-information";

        const title = document.createElement("h3");
        title.textContent = displayTitle;

        const topic = document.createElement("p");
        topic.textContent = lesson.topic || "";

        information.appendChild(title);
        information.appendChild(topic);

        // Lesknop

        const button = document.createElement("button");

        if (completed && unlocked) {
            button.textContent = "Opnieuw bekijken";
        } else if (unlocked) {
            button.textContent = "Start les";
        } else {
            button.textContent = "Vergrendeld";
            button.disabled = true;
        }

        button.addEventListener("click", () => openLesson(index));

        item.appendChild(icon);
        item.appendChild(information);
        item.appendChild(button);

        list.appendChild(item);
        });
    });
}

// ========================================
// VOORTGANG OP DE HOME- EN VOORTGANGSPAGINA
// ========================================

function updateHomeProgress() {
    const total = lessons.length;
    const done = completedLessons.length;
    const percent = total
        ? Math.round((done / total) * 100)
        : 0;

    const home = document.getElementById("homeProgress");

    if (home) {
        home.innerHTML = activeCourse.previewOnly?"":`
            <p><strong>${done} van de ${total} beschikbare onderdelen afgerond</strong></p>
            <div class="progress-track">
                <div class="progress-fill" style="width:${percent}%"></div>
            </div>
            <p class="small">${percent}% voltooid</p>
        `;
    }

    const bar = document.getElementById("progressBar");
    const text = document.getElementById("progressText");
    const detail = document.getElementById("progressDetail");

    if (bar) bar.style.width = percent + "%";

    if (text) {
        text.textContent = activeCourse.previewOnly?"De voortgang begint zodra de lessen beschikbaar zijn.":percent + "% van de beschikbare onderdelen voltooid.";
    }

    if (detail) {
        detail.textContent =activeCourse.previewOnly?"Nog geen lessen beschikbaar.":done + " van de " + total + " beschikbare onderdelen afgerond.";
    }
}

function renderProgress() {
    updateHomeProgress();

    const detail = document.getElementById("progressDetail");

    if (detail) {
        if(activeCourse.previewOnly){
            detail.textContent="Deze taal is nog een kijkversie. Alle rivieren zijn te bekijken; er is nog geen lesvoortgang.";
            return;
        }
        detail.innerHTML = `
            <p><strong>${completedLessons.length} van de
            ${lessons.length} beschikbare onderdelen afgerond.</strong></p>
        `;

        riverRoutes.forEach(river => {
            const p = document.createElement("p");
            const done = river.route.filter(l => completedLessons.includes(lessons.indexOf(l))).length;
            p.textContent = river.availableCount===0 ? river.name+": in ontwikkeling" : `${river.name}: ${done}/${river.route.length} beschikbare onderdelen afgerond`;
            detail.appendChild(p);
        });
        if (completedLessons.length > 0) {
            completedLessons.forEach(index => {

                const p = document.createElement("p");
                p.className = "progress-lesson";

                const icon = document.createElement("img");
                icon.src = "assets/icons/lesson-complete.png";
                icon.className = "progress-icon";
                icon.alt = "Afgerond";

                const title = document.createElement("span");
                title.textContent = getLessonDisplayTitle(index);

                p.appendChild(icon);
                p.appendChild(title);

                detail.appendChild(p);
            });
        } else {
            const p = document.createElement("p");
            p.textContent =
                "Je hebt nog geen lessen afgerond. Tijd om te beginnen!";
            detail.appendChild(p);
        }
    }
}


// ========================================
// EEN LES OPENEN
// ========================================

function openLesson(index) {
    if (!lessons[index] || !isUnlocked(index)) return;
    currentLesson = index;
    const lesson = lessons[index];
    const theory = document.getElementById("lessonContent");
    document.getElementById("lessonNumber").textContent =
        activeCourse.name + " · " + (riverRoutes.find(r => r.id === lesson.riverId)?.name || "Taalavontuur");
    document.getElementById("lessonTitle").textContent = lesson.title;
    theory.innerHTML = lesson.content || "";
    theory.classList.remove("hidden");
    const next = getNextLessonIndex(index);
    const lessonLanguage=activeLanguage, lessonId=lesson.id;
    showPage("lessonPage");
    window.OctunoBeta.refreshGuide("betaLessonGuide",window.OctunoBeta.lessonMessage(lesson));
    window.OctunoLessons.mount({
        lesson, threshold: PASS_PERCENT,
        host: document.getElementById("lessonEngine"), theory,
        onPass: () => {if(activeLanguage===lessonLanguage&&lessons[index]?.id===lessonId)completeCurrentLesson(index);},
        onPractice: result => {if(activeAppPage==="lessonPage"&&activeLanguage===lessonLanguage&&currentLesson===index)window.OctunoBeta.track(lessonLanguage,lessonId,"practice",result);},
        onResult: (result,results) => {if(activeAppPage==="lessonPage"&&activeLanguage===lessonLanguage&&currentLesson===index)window.OctunoBeta.recordResult(lessonLanguage,lessonId,result,results);},
        guide: message => window.OctunoBeta.guide(message),
        onRetry: () => {if(activeLanguage===lessonLanguage&&lessons[index]?.id===lessonId)openLesson(index);},
        onNext: () => {if(activeLanguage===lessonLanguage&&lessons[index]?.id===lessonId)goToNextLesson();},
        onBack: backToCourse,
        nextLabel: next >= 0 ? "Volgende les" : "Naar rivieren"
    });
}

function completeCurrentLesson(index) {
    if (currentLesson !== index || !lessons[index]) return;
    if (!completedLessons.includes(index)) {
        completedLessons.push(index);
        completedLessons.sort((a, b) => a - b);
        // De ontwikkelaarsmodus opent alle lessen, maar schrijft geen
        // kunstmatige testresultaten naar de echte cursusvoortgang.
        if (!OCTUNO_TEST_MODE) {
            try { saveProgress(); }
            catch (error) {
                console.error("Voortgang opslaan mislukt:", error);
                alert("Je score is behaald, maar de voortgang kon niet worden opgeslagen. Controleer of lokale opslag beschikbaar is.");
            }
        }
    }
    updateHomeProgress();
    renderLessons();
}

// ========================================
// OPNIEUW PROBEREN EN VOLGENDE LES
// ========================================

function retryLesson() {
    openLesson(currentLesson);
}

function goToNextLesson() {
    const next = getNextLessonIndex(currentLesson);

    if (next >= 0 && isUnlocked(next)) {
        openLesson(next);
    } else {
        backToCourse();
    }
}


// ========================================
// FEEDBACKFUNCTIE
// ========================================

function openFeedback() {
    document.getElementById("feedbackOverlay")
        .classList.remove("hidden");

    document.getElementById("feedbackStatus").textContent = "";
}

function closeFeedback() {
    document.getElementById("feedbackOverlay")
        .classList.add("hidden");
}

document.getElementById("feedbackForm")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    const form = this;
    const status = document.getElementById("feedbackStatus");
    const submitButton = document.getElementById("feedbackSubmit");

    document.getElementById("feedbackPage").value =
        window.location.href + " · " + activeCourse.name + (activeAppPage==="lessonPage" ? " · "+(lessons[currentLesson]?.title||"") : "");

    submitButton.disabled = true;
    submitButton.textContent = "Versturen...";

    status.textContent = "";

    try {
        const response = await fetch(
            "https://formspree.io/f/xkjrdjkw",
            {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {
            status.textContent =
                "Bedankt! Je feedback is succesvol verstuurd. ❤️";

            status.style.color = "#168653";

            form.reset();

            submitButton.textContent = "Verstuurd!";

            setTimeout(() => {
                closeFeedback();
                submitButton.disabled = false;
                submitButton.textContent = "Versturen";
            }, 2500);

        } else {
            throw new Error("Verzenden mislukt");
        }

    } catch (error) {
        status.textContent =
            "Oeps! Het versturen is niet gelukt. Probeer het opnieuw.";

        status.style.color = "#c94c4c";

        submitButton.disabled = false;
        submitButton.textContent = "Opnieuw proberen";
    }
});

// Formulier sluiten als je buiten het venster klikt
document.getElementById("feedbackOverlay")
    .addEventListener("click", function(event) {

    if (event.target === this) {
        closeFeedback();
    }
});

// ========================================
// APP STARTEN
// ========================================

const savedLanguage=getSavedLanguage();
setCourse(savedLanguage||"it");
if (OCTUNO_TEST_MODE) {
    const notice = document.createElement("p");
    notice.className = "oe-test-notice";
    notice.textContent = "Testmodus: resultaten worden niet opgeslagen.";
    document.querySelector(".container").prepend(notice);
}
updateHomeProgress();
renderLessons();
showPage(savedLanguage?"home":"languages");
