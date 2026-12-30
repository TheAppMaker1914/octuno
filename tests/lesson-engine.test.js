/* Uitvoeren vanaf de hoofdmap: node --test tests/lesson-engine.test.js */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {createDOM} = require("./dom-fixture");
const base = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(base,f),"utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m=>m[1]);
const init = (initial = [], testMode = false, extraStorage = {}) => {
    const {document,ids} = createDOM(html);
    const store = new Map([["octuno_it_progress_v1",JSON.stringify(initial)],...Object.entries(extraStorage)]);
    const errors = [];
    // Alleen in de Node-fixture kunnen alle lessen vrij worden gespeeld.
    const c = vm.createContext({document,URLSearchParams,console:{...console,error:e=>errors.push(String(e))},
        localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
        location:{search:testMode?"?test=1":"",href:"file:///octuno/index.html"},
        prompt:()=>"",scrollTo(){},scrollY:0, requestAnimationFrame:cb=>cb(),
        alert:s=>errors.push(s),setTimeout});
    c.window = c;
    for(const f of scripts.filter(f=>!f.includes("river-map.js"))) vm.runInContext(f==="js/app.js"&&testMode?read(f).replace("const OCTUNO_TEST_MODE = false;","const OCTUNO_TEST_MODE = true;"):read(f),c,{filename:f});
    const get = source=>vm.runInContext(source,c);
    const E = c.OctunoLessons, lessons=get("lessons");
    const host=ids.get("lessonEngine");
    const click = label=> {
        const b=host.querySelectorAll("button").find(b=>b.textContent===label&&!b.hidden&&!b.disabled);
        assert.ok(b,"Knop ontbreekt: "+label); b.click();
    };
    const feed = (q, wrong=false, partial=false) => {
        if (q.type==="choice"||q.type==="dialogue") click(q.options[wrong?(q.correctIndex+1)%q.options.length:q.correctIndex]);
        else if(q.type==="matching") {
            q.pairs.forEach(([left,right],i)=>{
                const cols=host.querySelectorAll(".oe-match-col");
                const l=cols[0].querySelectorAll("button").find(b=>b.textContent===left&&!b.disabled);
                assert.ok(l,"Linker woord ontbreekt: "+left); l.click();
                const target = wrong ? q.pairs[(i+1)%q.pairs.length][1] : right;
                const r=cols[1].querySelectorAll("button").find(b=>b.textContent===target&&!b.disabled);
                assert.ok(r,"Rechter betekenis ontbreekt: "+target); r.click();
            });
        } else if(q.type==="order") {
            const answer=q.accepted[0].split(" ");
            const arranged=wrong?answer.reverse():answer;
            for(const word of arranged) {
                const b=host.querySelectorAll(".oe-bank")[0].querySelectorAll("button").find(b=>E.normalize(b.textContent)===E.normalize(word)&&!b.disabled);
                assert.ok(b,"Tegel ontbreekt: "+word);
                b.click();
            }
        } else {
            const input=host.querySelectorAll("input,textarea")[0];
            assert.ok(input);
            input.value=typeof wrong === "string" ? wrong : wrong?"xyz fout antwoord":q.accepted[0];
            input.dispatch("input");
        }
        click(host.dataset.phase==="practice"?"Controleer antwoord":"Antwoord vastleggen");
        if (partial) return;
        click(host.querySelectorAll("button").find(b=>!b.hidden&&!b.disabled&&["Volgende opdracht","Verder naar de toets","Bekijk resultaat"].includes(b.textContent)).textContent);
    };
    return {c,document,ids,store,errors,get,E,lessons,host,click,feed};
};
const answer = q => q.type==="choice"||q.type==="dialogue"?q.correctIndex:
    q.type==="matching"?Object.fromEntries(q.pairs.map((_,i)=>[i,i])):
    q.type==="order"?q.accepted[0].split(" "):q.accepted[0];

test("alle 95 lesonderdelen en alle automatisch gemaakte toetsen kunnen starten en eindigen",()=>{
    const a=init();
    assert.equal(a.lessons.length,95);
    assert.equal(new Set(a.lessons.map(l=>l.id)).size,95);
    assert.deepEqual(Array.from(a.get("riverRoutes.map(r=>r.route.length)")),[29,22,22,22]);
    for(const lesson of a.lessons) {
        const session=new a.E.Session(lesson);
        session.start();
        while(session.phase==="practice"){
            session.submit(answer(session.question)); assert.equal(session.results.length,0); assert.ok(session.next());
        }
        assert.ok(session.startExam());
        while(session.phase==="exam"){
            const q=session.question; assert.ok(session.submit(answer(q)));
            assert.equal(session.submit(answer(q)),null); assert.ok(session.next());
        }
        assert.equal(session.phase,"result",lesson.id);
        assert.equal(session.score.percent,100,lesson.id);
        assert.equal(session.score.passed,true,lesson.id);
        if(lesson.type==="review") assert.equal(session.total,16,lesson.id);
        if(lesson.type==="checkpoint-test"&&!lesson.isRiverFinal) assert.equal(session.total,25,lesson.id);
    }
    assert.deepEqual(a.errors,[]);
});
test("pilot: 12 oefenopdrachten, 17 toetsopdrachten, 20 punten, alle 8 typen",()=>{
    const {E,lessons}=init();
    const s=new E.Session(lessons[0]);
    assert.equal(s.practice.length,12); assert.equal(s.exam.length,17); assert.equal(s.total,20);
    assert.equal(new Set(s.exam.map(q=>q.type)).size,8);
});
test("echte grens 69% / 70%, halfpunten en geen afronding naar 70%",()=>{
    const {E, get}=init();
    assert.equal(get("PASS_PERCENT"),70);
    for(const [earned,total,passed] of [[69,100,false],[70,100,true],[699.5,1000,false],[14,20,true],[13.5,20,false],[14.5,20,true]]) {
        const r=E.score([{earned,total}],70,total);
        assert.equal(r.passed,passed);
    }
    assert.equal(E.score([{earned:14,total:14}],70,20).passed,false);
    assert.equal(E.score([],70,0).passed,false);
    assert.equal(E.score([{earned:13.5,total:20}],70,20).percent,67.5);
});
test("shuffle bereikt alle vier posities, juiste optie en brondata blijven intact",()=>{
    const {E}=init();
    let seed=12345678;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
    const counts=[0,0,0,0];
    const source=["a","b","c","d"].map((label,index)=>({label,index}));
    for(let i=0;i<4000;i++){
        const shuffled=E.shuffle(source,random);
        counts[shuffled.findIndex(a=>a.index===3)]++;
        assert.equal(shuffled.length,4); assert.equal(new Set(shuffled.map(s=>s.index)).size,4);
    }
    assert.ok(counts.every(n=>n>800&&n<1200),counts.join(","));
    assert.deepEqual(source.map(o=>o.label),["a","b","c","d"]);
});
test("typcontrole: varianten, leestekens, apostroffen en betekenisvolle accenten",()=>{
    const {E}=init();
    const q={type:"translation",accepted:["Ho ventuno anni","Io ho ventuno anni"]};
    assert.equal(E.evaluate(q,"  HO ventuno anni! ").earned,1);
    assert.equal(E.evaluate(q,"Io ho ventuno anni.").earned,1);
    assert.equal(E.evaluate(q,"Ho ventotto anni").earned,0);
    assert.equal(E.evaluate(q,"").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["un'amica"]},"Un’amica.").earned,1);
    assert.equal(E.evaluate({type:"translation",accepted:["è"]},"e").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["ventitré"]},"ventitre").earned,0.5);
});
test("koppelen: elk correct paar één punt; geen punten voor fout of leeg; volgorde en dubbele tegels",()=>{
    const {E}=init();
    const q={type:"matching",pairs:[["a","1"],["b","2"],["c","3"],["d","4"]]};
    assert.equal(E.evaluate(q,{0:0,1:2,2:1,3:3}).earned,2);
    assert.equal(E.evaluate(q,{}).earned,0);
    const order={id:"test",type:"order",prompt:"Ordenen",tokens:["la","la","porta"],accepted:["la porta la"]};
    E.validate(order);
    assert.equal(E.evaluate(order,["la","porta","la"]).earned,1);
    assert.equal(E.evaluate(order,["porta","la","la"]).earned,0);
});
test("logica van de nieuwe UI: pilot doorlopen, alle opdrachtvormen, juiste score en opslaan",()=>{
    const a=init();
    assert.equal(a.get("isUnlocked(1)"),false);
    a.c.openLesson(0); assert.equal(a.host.dataset.phase,"theory");
    a.click("Start oefenen");
    const s=a.E.adapt(a.lessons[0]);
    a.feed(s.practice[0],true);
    for(const q of s.practice.slice(1)) a.feed(q);
    assert.equal(a.host.dataset.phase,"ready");
    a.click("Start eindtoets");
    assert.ok(a.ids.get("lessonContent").classList.contains("hidden"));
    for(const [i,q] of s.exam.entries()) a.feed(q,[0,2,3,4,5,6].includes(i));
    assert.equal(a.host.dataset.phase,"result");
    assert.ok(a.host.textContent.includes("70%"));
    assert.ok(a.host.textContent.includes("14 van 20 punten"));
    assert.equal(a.get("isUnlocked(1)"),true);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),["it-001"]);
    a.click("Volgende les");
    assert.equal(a.get("currentLesson"),1);
    assert.equal(a.host.dataset.phase,"theory");
    assert.deepEqual(a.errors,[]);
});
test("vernieuwde les 2: schrijfopdrachten tellen mee, 13/20 onvoldoende en 14/20 voldoende",()=>{
    const a=init(["it-001"]);
    a.c.openLesson(1);
    const {practice,exam}=a.E.adapt(a.lessons[1]);
    const written=exam.filter(q=>["translation","fill","conjugation","correction"].includes(q.type));
    assert.ok(written.length>=7);
    function run(wrongCount) {
        a.click("Start oefenen"); for(const q of practice) a.feed(q);
        a.click("Start eindtoets");
        for(const q of exam) a.feed(q,written.slice(0,wrongCount).includes(q));
    }
    run(7);
    assert.ok(a.host.textContent.includes("13 van 20 punten"));
    assert.equal(a.get("isUnlocked(2)"),false);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),["it-001"]);
    a.click("Opnieuw proberen"); assert.equal(a.host.dataset.phase,"theory");
    run(6);
    assert.ok(a.host.textContent.includes("14 van 20 punten"));
    assert.equal(a.get("isUnlocked(2)"),true);
    assert.deepEqual(a.errors,[]);
});
test("rivierontgrendeling, voortgang laden en testmodus schrijft niets",()=>{
    const a=init(["it-001","it-basic-final"]);
    assert.equal(a.get("riverUnlocked(riverRoutes[1])"),true);
    assert.equal(a.get("riverUnlocked(riverRoutes[2])"),true);
    assert.equal(a.get("riverUnlocked(riverRoutes[3])"),true);
    assert.equal(a.get("isUnlocked(1)"),true);
    const t=init(["it-001"],true);
    assert.ok(t.get("isUnlocked(14)"));
    t.c.openLesson(1);t.click("Start oefenen");
    for(const q of t.E.adapt(t.lessons[1]).practice) t.feed(q);
    t.click("Start eindtoets");
    for(const q of t.E.adapt(t.lessons[1]).exam) t.feed(q);
    assert.deepEqual(JSON.parse(t.store.get("octuno_it_progress_v1")),["it-001"]);
    assert.deepEqual(t.errors,[]);
});
test("niet invullen of dubbel klikken verhoogt score niet",()=>{
    const a=init();
    a.c.openLesson(0);a.click("Start oefenen");
    let check=a.host.querySelectorAll("button").find(b=>b.textContent==="Controleer antwoord");
    assert.equal(check.disabled,true);
    check.click(); assert.equal(a.host.dataset.phase,"practice");
    a.feed(a.E.adapt(a.lessons[0]).practice[0],false,true);
    assert.equal(check.hidden,true); check.click();
    const s=new a.E.Session(a.lessons[0]);
    assert.equal(s.next(),false); assert.equal(s.startExam(),false);
});


test("kleine typfouten: halfpunt, alleen bij geschreven antwoorden",()=>{
    const {E}=init();
    const q={type:"translation",accepted:["quattro"]};
    assert.equal(E.evaluate(q,"quatro").earned,0.5);
    assert.equal(E.evaluate(q,"quattroo").earned,0.5);
    assert.equal(E.evaluate(q,"qauttro").earned,0.5);
    assert.equal(E.evaluate(q,"quattrp").earned,0.5);
    assert.equal(E.evaluate(q,"qatro").earned,0);
    assert.equal(E.evaluate(q,"sette").earned,0);
    assert.equal(E.evaluate(q,"quattro").earned,1);
    assert.equal(E.evaluate({type:"translation",accepted:["tre"]},"ter").earned,0.5);
    assert.equal(E.evaluate({type:"translation",accepted:["tre"]},"pre").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["100"]},"1000").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["Ho ventuno anni"]},"Ho ventunno ani").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["Ho ventuno anni"]},"ventuno Ho anni").earned,0);
    assert.equal(E.evaluate({type:"conjugation",accepted:["parlo"]},"parla").earned,0);
    assert.equal(E.evaluate({type:"translation",accepted:["quattro"],allowTypo:false},"quatro").earned,0);
    assert.equal(E.evaluate({type:"order",accepted:["quattro anni"]},["quatro","anni"]).earned,0);
    assert.equal(E.evaluate({type:"fill",accepted:["ventuno"]},"ventunno").earned,0.5);
    assert.equal(E.evaluate({type:"correction",accepted:["ventotto"]},"ventoto").earned,0.5);
});

test("getalopdracht vraagt uitsluitend het getal en accepteert beide correcte vormen",()=>{
    const {E,lessons}=init();
    const q=E.adapt(lessons[0]).exam.find(q=>q.id==="e16");
    assert.equal(q.type,"fill");
    assert.ok(q.prompt.includes("Schrijf alleen het getal 21"));
    for(const answer of ["ventuno","ventun"]) assert.equal(E.evaluate(q,answer).earned,1);
    assert.equal(E.evaluate(q,"ventunno").earned,0.5);
    assert.equal(E.evaluate(q,"Ho ventuno anni").earned,0);
    assert.equal(E.evaluate(q,"21").earned,0);
});

test("halfpunt verschijnt als 0,5 in feedback en kan precies het verschil maken bij 70%",()=>{
    const a=init();
    a.c.openLesson(0); a.click("Start oefenen");
    const {practice,exam}=a.E.adapt(a.lessons[0]);
    for(const q of practice) {
        if(q.id==="p4"){
            a.feed(q,"dodicci",true);
            assert.ok(a.host.textContent.includes("Bijna goed! Kleine typfout."));
            assert.ok(a.host.textContent.includes("0,5 punt"));
            a.click("Volgende opdracht");
        } else a.feed(q);
    }
    a.click("Start eindtoets");
    // 6 foute punten + 1 klein typefoutje = 13,5/20, dus zakken.
    for(const [i,q] of exam.entries()) a.feed(q,q.id==="e16"?"ventunno":[0,2,3,4,5,6].includes(i));
    assert.ok(a.host.textContent.includes("67,5%"));
    assert.ok(a.host.textContent.includes("13,5 van 20 punten"));
    assert.ok(a.host.textContent.includes("0,5/1 punt · kleine typfout"));
    assert.ok(a.host.textContent.includes("Juiste spelling: ventuno"));
    assert.equal(a.get("isUnlocked(1)"),false);
    a.click("Opnieuw proberen"); a.click("Start oefenen");
    for(const q of practice) a.feed(q);
    a.click("Start eindtoets");
    for(const [i,q] of exam.entries()) a.feed(q,q.id==="e16"?"ventunno":[0,2,3,4,5].includes(i));
    assert.ok(a.host.textContent.includes("72,5%"));
    assert.ok(a.host.textContent.includes("14,5 van 20 punten"));
    assert.equal(a.get("isUnlocked(1)"),true);
    assert.deepEqual(a.errors,[]);
});


test("resultaatknoppen staan na het volledige antwoordenoverzicht bij slagen én zakken",()=>{
    for(const passed of [true,false]){
        const a=init(["it-001"]);
        a.c.openLesson(1);
        a.click("Start oefenen");
        for(const q of a.E.adapt(a.lessons[1]).practice) a.feed(q);
        a.click("Start eindtoets");
        for(const q of a.E.adapt(a.lessons[1]).exam) a.feed(q,!passed);
        assert.equal(a.host.dataset.phase,"result");
        const review=a.host.querySelector(".oe-review");
        const actions=a.host.querySelector(".oe-actions");
        assert.ok(review && actions);
        assert.equal(a.host.children[a.host.children.length-1],actions);
        assert.equal(a.host.children[a.host.children.length-2],review);
        assert.equal(review.querySelectorAll("details").length,17);
        const buttons=actions.querySelectorAll("button").map(b=>b.textContent);
        assert.ok(buttons.includes("Opnieuw proberen"));
        assert.ok(buttons.includes("Naar lessenoverzicht"));
        assert.equal(buttons.includes("Volgende les"),passed);
        assert.deepEqual(a.errors,[]);
    }
});

test("alle gewone lessen zijn vernieuwd; samenvattingen en toetsen zijn afgestemd",()=>{
    const {E,lessons}=init();
    let regular=0,review=0,checkpoint=0,final=0;
    for(const l of lessons){
        const s=new E.Session(l);
        if(l.isRiverFinal){
            final++; assert.equal(s.total,l.riverId==="basic"?70:55,l.id);
        } else if(l.type==="review"){
            review++; assert.equal(s.practice.length,8,l.id); assert.equal(s.total,16,l.id);
        } else if(l.type==="checkpoint-test"){
            checkpoint++; assert.equal(s.total,25,l.id); assert.equal(s.practice.length,0,l.id);
        } else {
            regular++;
            assert.equal(s.practice.length,12,l.id);
            assert.equal(s.exam.length,17,l.id);
            assert.equal(s.total,20,l.id);
            assert.ok(new Set(s.exam.map(q=>q.type)).size>=7,l.id);
            if(l.id!=="it-001"){
                assert.ok(l.planWords.length>=8,l.id);
                assert.ok(l.content.includes("Zo bouw je zelf een zin"),l.id);
            }
            for(const q of [...s.practice,...s.exam]){
                if(q.type==="choice"||q.type==="dialogue")assert.equal(q.options.length,4,l.id+" "+q.id);
                if(q.typoReject)for(const wrong of q.typoReject)assert.equal(E.evaluate(q,wrong).earned,0,l.id+" "+q.id);
            }
        }
    }
    assert.deepEqual([regular,review,checkpoint,final],[65,13,13,4]);
    assert.equal(E.normalize("Vorrei un po’ di zucchero."),E.normalize("Vorrei un po' di zucchero"));
    assert.notEqual(E.normalize("un po' di"), E.normalize("un podi"));
});
test("alle 95 lesonderdelen helemaal doorlopen via de knoppen in de DOM-fixture",()=>{
    const a=init([],true);
    for(const [i,l] of a.lessons.entries()){
        const {practice,exam}=a.E.adapt(l);
        a.c.openLesson(i);
        assert.equal(a.host.dataset.phase,"theory",l.id);
        if(practice.length){
            a.click("Start oefenen");
            for(const q of practice) {try { a.feed(q); } catch(e) {throw new Error(l.id+" "+q.id+" "+JSON.stringify(q),{cause:e});}}
        } else a.click("Verder naar de toets");
        a.click("Start eindtoets");
        for(const q of exam) {try { a.feed(q); } catch(e) {throw new Error(l.id+" "+q.id+" "+JSON.stringify(q),{cause:e});}}
        assert.equal(a.host.dataset.phase,"result",l.id);
        assert.ok(a.host.textContent.includes("100%"),l.id);
        assert.equal(a.host.querySelector(".oe-review").querySelectorAll("details").length,exam.length,l.id);
        assert.equal(a.host.children[a.host.children.length-1],a.host.querySelector(".oe-actions"),l.id);
    }
    assert.deepEqual(a.errors,[]);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),[]);
});

test("alle 64 vernieuwde lesplannen: geen identieke doelitems binnen oefenen of eindtoets",()=>{
    const a=init(),N=a.E.normalize;
    const regular=a.lessons.filter(l=>l.planWords);
    assert.equal(regular.length,64);
    for(const l of regular){
        const {practice,exam}=a.E.adapt(l);
        const theory=N(l.content.replace(/<[^>]+>/g," ").replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,"&").replace(/&quot;/g,'"'));
        for(const [stage,qs] of Object.entries({practice,exam})){
            const it=new Set(),nl=new Set();
            for(const q of qs){
                assert.ok(q.material?.length,l.id+" "+q.id);
                for(const m of q.material){
                    const i=N(m.it),n=N(m.nl);
                    assert.ok(!it.has(i),l.id+" "+stage+" herhaalt: "+m.it);
                    assert.ok(!nl.has(n),l.id+" "+stage+" herhaalt: "+m.nl);
                    assert.ok(theory.includes(i),l.id+" niet zichtbaar in theorie: "+m.it);
                    it.add(i);nl.add(n);
                }
            }
        }
        const exercised=new Set(practice.flatMap(q=>q.material.map(r=>N(r.it))));
        const newExam=exam.flatMap(q=>q.material).filter(r=>!exercised.has(N(r.it)));
        assert.ok(newExam.length>=5,l.id+" te weinig nieuwe toetsinhoud");
    }
});

test("les 2: alle personen, heten en zijn, derde persoon ook op de toets",()=>{
    const a=init();
    const l=a.lessons.find(l=>l.id==="it-002");
    const {practice,exam}=a.E.adapt(l);
    const all=[...practice,...exam].flatMap(q=>q.material.map(m=>m.it)).join(" ");
    for(const form of ["io sono","Tu sei","Lui è","Lei è","Noi","Voi","Loro","si chiama","ci chiamiamo","vi chiamate","si chiamano"]){
        assert.ok(all.toLowerCase().includes(form.toLowerCase()),form);
    }
    assert.ok(exam.some(q=>q.material.some(m=>m.it==="Lui si chiama Andrea.")));
    assert.ok(exam.some(q=>q.material.some(m=>m.it==="Lui è italiano."))||practice.some(q=>q.material.some(m=>m.it==="Lui è italiano.")));
    const item=a.E.translateFromPlan("alt",{it:"Lui si chiama Andrea.",nl:"Hij heet Andrea."},"it",true);
    assert.equal(a.E.evaluate(item,"Si chiama Andrea.").earned,1);
    assert.equal(a.E.evaluate(item,"Lui mi chiamo Andrea.").earned,0);
    const person=a.E.translateFromPlan("alt2",{it:"Lei è italiana.",nl:"Zij is Italiaans."},"nl",true);
    assert.equal(a.E.evaluate(person,"Ze is Italiaans.").earned,1);
});

test("alle 30 samenvattingen en riviertoetsen: geen identieke gegenereerde vraagdoelen binnen een reeks",()=>{
    const a=init(),N=a.E.normalize;
    const tests=a.lessons.filter(l=>l.type==="review"||l.type==="checkpoint-test");
    assert.equal(tests.length,30);
    for(const l of tests){
        const {practice,exam}=a.E.adapt(l);
        for(const [stage,qs] of Object.entries({practice,exam})){
            const it=new Set(),nl=new Set();
            for(const q of qs)for(const m of q.material||[]){
                assert.ok(!it.has(N(m.it))&&!nl.has(N(m.nl)),l.id+" "+stage+" "+m.it);
                it.add(N(m.it));nl.add(N(m.nl));
            }
        }
    }
});

test("taalkeuze: Engels en Italiaans hebben eigen routes en opgeslagen voortgang",()=>{
    const a=init(["it-001"]);
    assert.equal(a.get("activeAppPage"),"languages");
    assert.equal(a.ids.get("languageList").querySelectorAll("button").length,7);
    assert.equal(a.get("activeLanguage"),"it");
    function chooseLanguage(name){
        a.c.showPage("languages");
        const button=a.ids.get("languageList").querySelectorAll("button").find(b=>b.getAttribute("aria-label")===name+" kiezen");
        assert.ok(button);button.click();
    }
    chooseLanguage("Engels");
    assert.equal(a.get("activeLanguage"),"en");
    assert.equal(a.get("activeAppPage"),"home");
    assert.equal(a.ids.get("languageBanner").textContent,"English");
    assert.equal(a.ids.get("welcomeTitle").textContent,"Welcome!");
    assert.deepEqual(Array.from(a.get("riverRoutes.map(r=>r.route.length)")),[29,22,22,22]);
    assert.deepEqual(Array.from(a.get("completedLessons")),[]);
    assert.equal(a.get("isUnlocked(0)"),true);
    assert.equal(a.get("isUnlocked(1)"),false);
    assert.equal(a.get("riverUnlocked(riverRoutes[1])"),false);
    assert.equal(a.get("riverFinished('basic')"),false);
    a.c.openLesson(0);
    assert.ok(a.ids.get("lessonNumber").textContent.startsWith("Engels"));
    const {practice,exam}=a.E.adapt(a.lessons[0]);
    a.click("Start oefenen");for(const q of practice)a.feed(q);
    a.click("Start eindtoets");for(const q of exam)a.feed(q);
    assert.ok(a.host.textContent.includes("100%"));
    assert.deepEqual(JSON.parse(a.store.get("octuno_en_progress_v1")),["en-001"]);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),["it-001"]);
    chooseLanguage("Italiaans");
    assert.equal(a.lessons.length,95);
    assert.equal(a.get("activeLanguage"),"it");
    assert.deepEqual(Array.from(a.get("completedLessons")),[0]);
    assert.equal(a.get("isUnlocked(1)"),true);
    chooseLanguage("Engels");
    assert.equal(a.lessons.length,95);
    assert.equal(a.get("isUnlocked(1)"),true);
    assert.equal(a.store.get("octuno_active_language_v1"),"en");
    assert.equal(a.get("riverFinished('basic')"),false);
    assert.deepEqual(a.errors,[]);
});

test("Engelse taal en voortgang worden na herstart hersteld",()=>{
    const a=init(["it-001","it-002"],false,{
        "octuno_active_language_v1":"en",
        "octuno_en_progress_v1":JSON.stringify(["en-001","en-002","it-001","onbekend"])
    });
    assert.equal(a.get("activeLanguage"),"en");
    assert.equal(a.get("activeAppPage"),"home");
    assert.deepEqual(Array.from(a.get("completedLessons")),[0,1]);
    assert.ok(a.get("isUnlocked(2)"));
    assert.ok(!a.get("isUnlocked(3)"));
    assert.ok(a.ids.get("homeProgress").textContent.includes("2 van de 95"));
    a.c.selectLanguage("it");
    assert.deepEqual(Array.from(a.get("completedLessons")),[0,1]);
    assert.equal(a.lessons.length,95);
    assert.deepEqual(a.errors,[]);
});

test("alle 95 Engelse onderdelen doorlopen via de lesknoppen in testmodus",()=>{
    const a=init([],true);
    a.c.selectLanguage("en");
    assert.equal(a.lessons.length,95);
    for(const [index,l] of a.lessons.entries()){
        const {practice,exam}=a.E.adapt(l);
        a.c.openLesson(index);
        assert.equal(a.host.dataset.phase,"theory",l.id);
        if(practice.length){
            a.click("Start oefenen");
            for(const q of practice)a.feed(q);
        } else a.click("Verder naar de toets");
        a.click("Start eindtoets");
        for(const q of exam)a.feed(q);
        assert.ok(a.host.textContent.includes("100%"),l.id);
        assert.equal(a.host.querySelector(".oe-review").querySelectorAll("details").length,exam.length,l.id);
        assert.equal(a.host.children[a.host.children.length-1],a.host.querySelector(".oe-actions"),l.id);
    }
    assert.equal(a.store.has("octuno_en_progress_v1"),false);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),[]);
    // In de ontwikkelaarsmodus telt de voortgang alleen in het geheugen.
    assert.equal(a.get("riverFinished('basic')"),true);
    assert.equal(a.get("riverUnlocked(riverRoutes[1])"),true);
    assert.deepEqual(a.errors,[]);
});

test("Engelse theorie, variatie, 20/16/25 punten, taalnamen en antwoordvarianten",()=>{
    const a=init([],true),N=a.E.normalize;
    a.c.selectLanguage("en");
    for(const [i,l] of a.lessons.entries()){
        const session=new a.E.Session(l);
        const regular=l.type!=="review"&&l.type!=="checkpoint-test";
        assert.equal(session.total,l.isRiverFinal?(l.riverId==="basic"?70:55):l.type==="review"?16:l.type==="checkpoint-test"?25:20,l.id);
        if(l.type==="review")assert.equal(session.practice.length,8,l.id);
        if(regular){
            assert.equal(session.practice.length,12,l.id);
            assert.equal(session.exam.length,17,l.id);
            assert.ok(new Set(session.exam.map(q=>q.type)).size>=7,l.id);
        }
        const theory=N(l.content.replace(/<[^>]+>/g," ").replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,"&").replace(/&quot;/g,'"'));
        for(const [stage,qs] of Object.entries({practice:session.practice,exam:session.exam})){
            const targets=new Set(),dutch=new Set();
            for(const q of qs){
                assert.ok(!q.prompt.includes("Italiaans")&&!q.direction?.includes("Italiaans"),q.prompt);
                if(q.type==="choice"||q.type==="dialogue")assert.equal(q.options.length,4,l.id+" "+q.id);
                for(const m of q.material){
                    assert.equal(m.language,"en");
                    assert.ok(!targets.has(N(m.target))&&!dutch.has(N(m.nl)),l.id+" "+stage+" "+m.target);
                    targets.add(N(m.target));dutch.add(N(m.nl));
                    if(regular)assert.ok(theory.includes(N(m.target)),l.id+" niet in theorie: "+m.target);
                }
            }
        }
    }
    const words=a.lessons[0].planWords;
    const getWord=text=>words.find(r=>r.it===text);
    const forty=a.E.translateFromPlan("demo",getWord("forty-two"),"it");
    assert.equal(a.E.evaluate(forty,"forty two").earned,1);
    assert.equal(a.E.evaluate(forty,"forty-two").earned,1);
    const hundred=a.E.translateFromPlan("demo2",getWord("two hundred and fifty"),"it");
    assert.equal(a.E.evaluate(hundred,"two hundred fifty").earned,1);
    assert.equal(a.E.evaluate(hundred,"two hundred and fifty").earned,1);
    assert.equal(a.E.evaluate({type:"translation",accepted:["forty"],answerLanguage:"en"},"fourty").earned,0.5);
    assert.equal(a.E.evaluate({type:"translation",accepted:["She works."],answerLanguage:"en"},"She work.").earned,0);
    const you=a.lessons[2].planWords.find(r=>r.it==="you are");
    assert.equal(a.E.evaluate(a.E.translateFromPlan("en-contraction",you,"it"),"you're").earned,1);
});

test("taalwissel ververst de rivierkaart pas na vervangen van de route, zonder oude lesknoppen",()=>{
    const a=init(["it-001"]);
    const routes=a.get("riverRoutes"),lessons=a.lessons;
    const refreshed=[];
    a.c.octunoResetRiverForLanguage=()=>refreshed.push([a.get("activeLanguage"),a.get("riverRoutes[0].route.length"),a.lessons[0].id]);
    a.c.openLesson(0);
    a.c.selectLanguage("en");
    assert.equal(a.host.children.length,0);
    assert.equal(a.get("riverRoutes"),routes);
    assert.equal(a.get("lessons"),lessons);
    a.c.selectLanguage("it");
    assert.deepEqual(refreshed,[["en",29,"en-001"],["it",29,"it-001"]]);
    assert.deepEqual(a.errors,[]);
});

test("de Engelse wereld toont eigen logo, mascotte en achtergrond; Italiaans en taalkeuze behouden hun stijl",()=>{
    const a=init();
    const logo=a.ids.get("worldLogo"), mascot=a.ids.get("welcomeMascot");
    const english="assets/worlds/english/";
    function checkEnglish(){
        assert.equal(logo.src,english+"logoenglish.png");
        assert.equal(mascot.src,english+"octuno.png");
        assert.ok(a.document.body.classList.contains("world-english"));
        assert.ok(!a.document.body.classList.contains("world-italian"));
    }
    assert.equal(logo.src,"assets/branding/logo.png");
    a.c.selectLanguage("en");checkEnglish();
    a.c.showPage("course");checkEnglish();
    a.c.showPage("languages");
    assert.equal(logo.src,"assets/branding/logo.png");
    assert.ok(a.document.body.classList.contains("world-chooser"));
    assert.ok(!a.document.body.classList.contains("world-english"));
    a.c.selectLanguage("it");
    assert.equal(logo.src,"assets/worlds/italian/logoitalian.png");
    assert.equal(mascot.src,"assets/branding/octuno.png");
    assert.ok(a.document.body.classList.contains("world-italian"));
    a.c.selectLanguage("en");checkEnglish();
    assert.match(read("css/languages.css"),/\.world-english \.world-header\s*\{[^}]*url\("\.\.\/assets\/worlds\/english\/background\.png"\)/);
    assert.match(read("css/octuno.css"),/url\("\.\.\/assets\/worlds\/italian\/background\.png\.png"\)/);
    for(const file of ["logoenglish.png","octuno.png","background.png"]){
        const bytes=fs.readFileSync(path.join(base,english,file));
        assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    }
    assert.deepEqual(a.errors,[]);
});

test("de vier Britse rivierlandschappen hebben eigen PNG's en houden water, leslabels en bruggen vrij",()=>{
    const a=init(), art=a.c.OctunoRiverArt;
    const expected={basic:"Wales",holiday:"Schotse Highlands",work:"Engelse steden",leisure:"Engelse dorpen"};
    const png=f=>assert.equal(fs.readFileSync(path.join(base,f)).subarray(0,8).toString("hex"),"89504e470d0a1a0a",f);
    const themes=[];
    for(const [id,region] of Object.entries(expected)){
        assert.equal(art.get("it",id),null);
        const theme=art.get("en",id);themes.push(theme);
        assert.equal(theme.region,region);png(theme.ground);png(theme.previewPath);
        assert.equal(theme.sprites.length,9);
        for(const name of theme.sprites)png(theme.directory+name+".png");
        const width=360,height=1540;
        // Sample dezelfde kubische SVG-bochten als de echte rivier (afstand
        // tussen samples is klein genoeg voor uitsluiting van de oevers).
        const samples=[];
        for(let y=height,dir=1;y>0;dir*=-1){
            const next=Math.max(0,y-360);
            for(let i=0;i<=100;i++){
                const t=i/100,inv=1-t;
                samples.push({x:180+3*115*dir*t*inv,y:y+(next-y)*t});
            }
            y=next;
        }
        const lessonPoints=Array.from({length:7},(_,i)=>samples[Math.round((i+1)*(samples.length-1)/8)]);
        const obstacles=[{x:95,y:270,w:170,h:64}];
        const placed=art.layout(theme,{width,height,samples,obstacles,lessonPoints});
        assert.ok(placed.length>=8,id+" heeft voldoende decoraties: "+placed.length);
        assert.ok(new Set(placed.map(p=>p.name)).size>=5,id);
        for(let i=0;i<placed.length;i++){
            const p=placed[i]; png(p.href);
            assert.ok(p.x>=4&&p.y>=5&&p.x+p.w<=width-4&&p.y+p.h<=height-5,id);
            assert.ok(!samples.some(q=>{
                const dx=Math.max(p.x-q.x,0,q.x-p.x-p.w),dy=Math.max(p.y-q.y,0,q.y-p.y-p.h);
                return dx*dx+dy*dy<67*67;
            }),id+" loopt over oever");
            const boxes=[...obstacles,...lessonPoints.map(q=>({x:q.x-74,y:q.y-42,w:148,h:132})),...placed.slice(0,i)];
            assert.ok(!boxes.some(q=>p.x<q.x+q.w+6&&p.x+p.w+6>q.x&&p.y<q.y+q.h+6&&p.y+p.h+6>q.y),id+" overlap");
        }
    }
    assert.equal(new Set(themes.map(t=>t.ground)).size,4);
    png(art.swimmer);png(art.finalCity);
    assert.match(read("js/river-map.js"),/if \(art\) \{\s*renderEnglishRiverWorld/);
});

test("Engelse rivierkeuze opent alle drie vergrendelde landschappen zonder lesknoppen of voortgang te ontgrendelen",()=>{
    const a=init([],false,{octuno_en_progress_v1:JSON.stringify(["en-001","en-002","en-003","en-004","en-005","en-basic-review-1","en-basic-checkpoint-1"])});
    a.get("setCourse('en')");
    const art=a.c.OctunoRiverArt;
    const {createRiverDOM}=require("./river-preview-fixture");
    const browser=createRiverDOM();a.c.document=browser.document;
    a.c.MutationObserver=class{observe(){} disconnect(){}};
    a.c.cancelAnimationFrame=()=>{};a.c.matchMedia=()=>({matches:true});
    vm.runInContext(read("js/river-map.js"),a.c,{filename:"js/river-map.js"});
    browser.start();
    const map=()=>browser.document.getElementById("riverMap");
    const notice=()=>browser.document.getElementById("riverEmptyNotice");
    const chooser=()=>browser.document.getElementById("riverChooser");
    const choose=id=>{
        browser.document.getElementById("riverSwitchButton").click();
        const button=chooser().querySelectorAll("button").find(b=>b.dataset.riverId===id);
        assert.ok(button,id);assert.equal(button.disabled,false,id);button.click();
    };
    const originalProgress=a.store.get("octuno_en_progress_v1");
    const originalRoute=a.lessons.map(l=>l.id).join(",");
    assert.equal(map().querySelectorAll(".river-location").length,29);
    assert.equal(a.store.get("octuno_active_river_en_v1"),"basic");
    for(const id of ["holiday","work","leisure"]){
        const river=a.get(`riverRoutes.find(r=>r.id==="${id}")`);
        assert.equal(a.c.riverUnlocked(river),false);assert.equal(art.access("en",river,false),"preview");
        assert.equal(art.access("it",river,false),"locked");
        if(id==="holiday"){
            // Ook via de vertakking op de kaart is de voorvertoning klikbaar.
            const branch=map().querySelectorAll(".river-branch-choice").find(b=>b.dataset.riverId===id);
            assert.ok(branch);assert.equal(branch.disabled,false);assert.equal(branch.dataset.riverPreview,"true");branch.click();
        } else choose(id);
        const theme=art.get("en",id);
        assert.equal(a.c.octunoActiveRiver,id);assert.equal(map().hidden,false);assert.equal(map().dataset.riverPreview,"true");
        assert.equal(map().dataset.riverRegion,theme.region);assert.equal(map().querySelector("svg").viewBox.baseVal.height,art.previewHeight);
        assert.equal(map().querySelectorAll(".river-location").length,0);
        const landmarks=map().querySelectorAll("#riverLandmarks image");
        assert.ok(landmarks.length>=8,id+" heeft voldoende landschapselementen");
        assert.ok(landmarks.every(n=>n.getAttribute("href").startsWith(theme.directory)));
        assert.equal(map().querySelector("#riverGrassTexture image").getAttribute("href"),theme.ground);
        assert.equal(map().querySelectorAll("#riverBridges image").length,1);assert.equal(map().querySelectorAll("#riverHarbors image").length,1);
        assert.equal(notice().hidden,false);assert.ok(notice().textContent.includes("Voorvertoning"));assert.ok(notice().scrolled);
        assert.equal(a.store.get("octuno_active_river_en_v1"),"basic");
        assert.equal(a.store.get("octuno_en_progress_v1"),originalProgress);assert.equal(a.lessons.map(l=>l.id).join(","),originalRoute);
    }
    notice().querySelector("button").click();
    assert.equal(a.c.octunoActiveRiver,"basic");assert.equal(map().querySelectorAll(".river-location").length,29);assert.equal(notice().hidden,true);
    choose("holiday");a.get("setCourse('it')");a.c.octunoResetRiverForLanguage();
    assert.equal(map().dataset.riverPreview,undefined);assert.equal(a.c.octunoActiveRiver,"basic");
    browser.document.getElementById("riverSwitchButton").click();
    assert.equal(chooser().querySelectorAll("button").find(b=>b.dataset.riverId==="holiday").disabled,true);
    a.get("setCourse('en')");a.c.octunoResetRiverForLanguage();assert.equal(a.c.octunoActiveRiver,"basic");
    assert.equal(a.store.get("octuno_en_progress_v1"),originalProgress);
    assert.deepEqual(a.errors,[]);
});


test("Taalhavens, Brugwachtersproeven en Grote rivierproeven vernieuwd in beide talen",()=>{
    const a=init([],true);
    for(const language of ["it","en"]){
        a.c.selectLanguage(language);
        const reviews=a.lessons.filter(l=>l.type==="review");
        const checkpoints=a.lessons.filter(l=>l.type==="checkpoint-test");
        assert.equal(reviews.length,13);
        assert.equal(checkpoints.length,17);
        for(const l of reviews){
            assert.equal(l.engine.practice.length,8,l.id);
            assert.equal(l.engine.exam.length,16,l.id);
            assert.ok(l.content.includes("Onthoud:")&&l.content.includes("Voorbeeld:"),l.id);
            assert.ok(l.engine.practice.some(q=>q.type==="translation"),l.id);
        }
        for(const l of checkpoints){
            assert.equal(l.engine.exam.length,l.isRiverFinal?(l.riverId==="basic"?70:55):25,l.id);
            assert.equal(l.engine.exam.filter(q=>q.id.startsWith("cp-word")).length,10,l.id);
            const translations=l.engine.exam.filter(q=>q.id.startsWith("cp-b")&&q.type==="translation");
            assert.ok(translations.some(q=>q.direction.startsWith("Nederlands →")),l.id);
            assert.ok(translations.some(q=>q.direction.endsWith("→ Nederlands")),l.id);
        }
    }
});

test("Engelse themarivieren worden speelbaar na de Basisrivier",()=>{
    const a=init();
    a.c.selectLanguage("en");
    const basic=a.get("riverRoutes[0].route.map(l=>l.id)");
    a.store.set("octuno_en_progress_v1",JSON.stringify(basic));
    a.c.selectLanguage("it");a.c.selectLanguage("en");
    assert.ok(a.get("riverFinished('basic')"));
    for(const id of ["holiday","work","leisure"]){
        const river=a.get(`riverRoutes.find(r=>r.id==="${id}")`);
        assert.equal(river.route.length,22,id);
        assert.ok(a.c.riverUnlocked(river),id);
        assert.equal(a.c.OctunoRiverArt.access("en",river,true),"play",id);
        assert.equal(a.c.isUnlocked(a.lessons.indexOf(river.route[0])),true,id);
        assert.equal(a.c.isUnlocked(a.lessons.indexOf(river.route[1])),false,id);
    }
});

test("feedbackformulier vereist naam en geldig e-mailadres, les blijft optioneel",()=>{
    const input=id=>html.match(new RegExp("<input[^>]*id=\""+id+"\"[^>]*>"))?.[0];
    const name=input("feedbackName"),email=input("feedbackEmail"),lesson=input("feedbackLesson");
    assert.ok(name&&/\brequired\b/.test(name)&&name.includes('name="naam"'));
    assert.ok(name.includes('pattern='));
    assert.ok(email&&/\brequired\b/.test(email)&&email.includes('type="email"')&&email.includes('name="contact_email"'));
    assert.ok(lesson&& !/\brequired\b/.test(lesson)&&lesson.includes('name="les"'));
});

test("vijf volledige nieuwe cursussen zijn selecteerbaar met eigen presentatie en gescheiden voortgang",()=>{
    const a=init(["it-001"],false,{octuno_en_progress_v1:JSON.stringify(["en-001"])});
    const names={de:["Duits","german"],fr:["Frans","french"],es:["Spaans","spanish"],pt:["Portugees","portuguese"],sv:["Zweeds","swedish"]};
    const png=f=>assert.equal(fs.readFileSync(path.join(base,f)).subarray(0,8).toString("hex"),"89504e470d0a1a0a",f);
    assert.equal(a.ids.get("languageList").querySelectorAll("button").length,7);
    png("assets/branding/flags-background.png");
    assert.match(read("css/languages.css"),/\.world-chooser \.world-header\s*\{[^}]*flags-background\.png/);
    // Alleen de actieve cursus wordt opgebouwd.
    assert.deepEqual(Array.from(a.get("Object.keys(compiledCourses)")),["it"]);
    for(const [id,[name,folder]] of Object.entries(names)){
        a.c.showPage("languages");
        const button=a.ids.get("languageList").querySelectorAll("button").find(b=>b.getAttribute("aria-label")===name+" kiezen");
        assert.ok(button,id);assert.ok(button.textContent.includes("65 lessen"),id);
        button.click();
        assert.equal(a.get("activeLanguage"),id);
        assert.equal(a.lessons.length,95,id);
        assert.equal(a.get("completedLessons.length"),0);
        const dir="assets/worlds/"+folder+"/";
        assert.equal(a.ids.get("worldLogo").src,dir+"logo.png");
        assert.equal(a.ids.get("welcomeMascot").src,dir+"octuno.png");
        assert.ok(a.document.body.classList.contains("world-"+folder));
        assert.equal(a.ids.get("homeCourseButton").textContent,"Verder leren");
        assert.ok(a.ids.get("homeCourseNotice").textContent.includes("testfase"));
        a.c.showPage("progress");
        assert.ok(a.ids.get("progressDetail").textContent.replace(/\s+/g," ").includes("0 van de 95"));
        assert.equal(a.store.has("octuno_"+id+"_progress_v1"),false);
        for(const file of ["logo.png","octuno.png","background.png","rivers/octuno-swim.png"])png(dir+file);
        png("assets/flags/"+id+".png");
        // Sluit een werkelijke les af via de interactieve knoppen.
        a.c.openLesson(0);
        assert.equal(a.host.dataset.phase,"theory",id);
        const {practice,exam}=a.E.adapt(a.lessons[0]);
        a.click("Start oefenen");for(const q of practice)a.feed(q);
        a.click("Start eindtoets");for(const q of exam)a.feed(q);
        assert.equal(a.host.dataset.phase,"result",id);
        assert.ok(a.host.textContent.includes("100%"),id);
        assert.equal(a.host.children[a.host.children.length-1],a.host.querySelector(".oe-actions"),id);
        assert.deepEqual(JSON.parse(a.store.get("octuno_"+id+"_progress_v1")),[id+"-001"]);
    }
    a.c.selectLanguage("en");assert.equal(a.lessons.length,95);assert.deepEqual(Array.from(a.get("completedLessons")),[0]);
    a.c.selectLanguage("it");assert.equal(a.lessons.length,95);assert.deepEqual(Array.from(a.get("completedLessons")),[0]);
    for(const id of Object.keys(names)){
        a.c.selectLanguage(id);assert.deepEqual(Array.from(a.get("completedLessons")),[0],id);
    }
    assert.deepEqual(a.errors,[]);
});

test("alle twintig nieuwe rivierkaarten tonen speelbare lesstenen in testmodus en eigen kunst",()=>{
    const a=init([],true,{octuno_active_language_v1:"de"});
    const {createRiverDOM}=require("./river-preview-fixture");
    const browser=createRiverDOM();a.c.document=browser.document;
    a.c.MutationObserver=class{observe(){} disconnect(){}};
    a.c.cancelAnimationFrame=()=>{};a.c.matchMedia=()=>({matches:true});
    vm.runInContext(read("js/river-map.js"),a.c,{filename:"js/river-map.js"});
    browser.start();
    const map=()=>browser.document.getElementById("riverMap");
    const notice=()=>browser.document.getElementById("riverEmptyNotice");
    const png=f=>assert.equal(fs.readFileSync(path.join(base,f)).subarray(0,8).toString("hex"),"89504e470d0a1a0a",f);
    const regions={
        de:["Beiers landschap","Duits binnenland","Duitse steden","Duitse wintersport"],
        fr:["Franse wijngaarden","Franse kust","Parijs","Franse Alpen"],
        es:["Spaans binnenland","Spaanse kust","Barcelona","Spaanse eilanden"],
        pt:["Portugees binnenland","Portugese kust","Portugese steden","Portugese watersport"],
        sv:["Zweeds binnenland","Zweedse bossen en meren","Stockholm","Zweedse wintersport"]
    };
    const seen=new Set(),art=a.c.OctunoRiverArt;
    for(const [lang,labels] of Object.entries(regions)){
        a.get(`setCourse("${lang}")`);a.c.octunoResetRiverForLanguage();
        assert.equal(a.lessons.length,95);
        assert.equal(a.get("riverRoutes.length"),4);
        for(const [i,id] of ["basic","holiday","work","leisure"].entries()){
            const river=a.get(`riverRoutes.find(r=>r.id==="${id}")`);
            assert.equal(art.access(lang,river,true),"play");
            assert.equal(a.c.riverUnlocked(river),true);
            if(i>0){
                browser.document.getElementById("riverSwitchButton").click();
                const button=browser.document.getElementById("riverChooser").querySelectorAll("button").find(b=>b.dataset.riverId===id);
                assert.ok(button&&!button.disabled);button.click();
            }
            const theme=art.get(lang,id);
            assert.equal(theme.region,labels[i]);
            assert.equal(a.c.octunoActiveRiver,id);assert.equal(map().dataset.riverPreview,undefined);
            assert.equal(map().dataset.riverRegion,labels[i]);assert.equal(map().hidden,false);
            assert.equal(map().querySelectorAll(".river-location").length,id==="basic"?29:22,lang+" "+id);
            assert.equal(map().querySelector("#riverGrassTexture image").getAttribute("href"),theme.ground);
            assert.equal(notice().hidden,true);
            const landmarks=map().querySelectorAll("#riverLandmarks image");
            assert.ok(landmarks.length>=8,lang+" "+id+" herkenningspunten");
            assert.ok(landmarks.every(n=>n.getAttribute("href").startsWith(theme.directory)));
            for(const img of map().querySelectorAll("image"))png(img.getAttribute("href"));
            // De eindstad heeft altijd een afbeelding, ook in de drie
            // themarivieren. De doorgang volgt de echte water-middenlijn.
            const city=map().querySelector("#riverFinalCity");
            assert.ok(city,lang+" "+id+" eindstad");
            assert.equal(city.getAttribute("data-open-canal"),"true");
            assert.equal(Number(city.getAttribute("x")),5);
            assert.equal(Number(city.getAttribute("width")),350);
            const banks=city.querySelectorAll("svg");
            assert.equal(banks.length,2,lang+" "+id+" twee oevers");
            for(const [bank,originalX,newX] of [[banks[0],0,18],[banks[1],235,217]]){
                assert.equal(bank.getAttribute("viewBox"),originalX+" 0 115 228");
                assert.equal(bank.getAttribute("overflow"),"hidden");
                assert.equal(+bank.getAttribute("x"),newX);
                assert.equal(+bank.getAttribute("width"),115);
                assert.equal(+bank.getAttribute("height"),228);
                const artwork=bank.querySelector("image");
                assert.equal(artwork.getAttribute("href"),theme.finalCity);
                assert.equal(+artwork.getAttribute("width"),350);
                assert.equal(+artwork.getAttribute("height"),228);
            }
            const leftCanal=+city.getAttribute("x") + +banks[0].getAttribute("x") + +banks[0].getAttribute("width");
            const rightCanal=+city.getAttribute("x") + +banks[1].getAttribute("x");
            assert.deepEqual([leftCanal,rightCanal],[138,222],lang+" "+id+" compactere doorgang");
            assert.equal(rightCanal-leftCanal,84,lang+" "+id+" 30% minder tussenruimte");
            const cityY=+city.getAttribute("y"),cityH=+city.getAttribute("height");
            const path=map().querySelector("#riverCenterLine"),length=path.getTotalLength();
            const riverLocation=river.route.length;
            const finalPoint=path.getPointAtLength(length*riverLocation/(riverLocation+1));
            assert.ok(Math.abs(finalPoint.x-180)<.01,lang+" "+id+" middelpunt "+finalPoint.x);
            assert.ok(finalPoint.y>=cityY&&finalPoint.y<=cityY+cityH);
            let samples=0;
            for(let d=Math.max(0,length-600);d<=length;d+=2){
                const pt=path.getPointAtLength(d);
                if(pt.y<cityY||pt.y>cityY+cityH)continue;
                samples++;
                assert.ok(Math.abs(pt.x-180)<.01,lang+" "+id+" rivier buiten kanaal bij "+pt.y);
                // De stadsrand staat dichter bij het water en mag de
                // buitenste oeverstenen raken. De middelste 84 eenheden
                // blijven vrij; de gehele vrije zone ligt binnen het water.
                assert.ok(pt.x-49<=leftCanal&&pt.x+49>=rightCanal,lang+" "+id+" water niet in kanaal");
                assert.ok(pt.x-leftCanal>=41.99&&rightCanal-pt.x>=41.99,lang+" "+id+" kanaal niet vrij");
                assert.deepEqual(a.c.riverCityPoint(map(),pt),pt);
            }
            assert.ok(samples>80,lang+" "+id+" onvoldoende kanaalmonsters");
            const finalButton=map().querySelectorAll(".river-location").find(b=>+b.dataset.lessonIndex===a.lessons.indexOf(river.route.at(-1)));
            assert.ok(finalButton,lang+" "+id+" eindproefknop");
            assert.ok(Math.abs(parseFloat(finalButton.style.left)-50)<.001,lang+" "+id+" knop in het water");
            seen.add(theme.ground);
            assert.equal(a.get("completedLessons.length"),0);
            assert.equal(a.store.has("octuno_"+lang+"_progress_v1"),false);
        }
    }
    assert.equal(seen.size,20);
    assert.deepEqual(a.errors,[]);
});

// Alle opdrachten, ook optionele alternatieve antwoorden en fouten, gaan
// via dezelfde score- en sessie-engine als de app. Deze test is snel
// genoeg om ook bij iedere Android-build uit te voeren.
test("325 nieuwe lessen en 150 proeven en herhalingen volledig doorlopen en gecontroleerd",()=>{
    const a=init([],true),N=a.E.normalize;
    const counts={regular:0,review:0,checkpoint:0,final:0};
    for(const lang of ["de","fr","es","pt","sv"]){
        a.get(`setCourse("${lang}")`);
        assert.equal(a.get("PASS_PERCENT"),70);
        assert.deepEqual(Array.from(a.get("riverRoutes.map(r=>r.route.length)")),[29,22,22,22]);
        assert.equal(new Set(a.lessons.map(l=>l.id)).size,95);
        assert.deepEqual(new Set(a.lessons.map(l=>l.id)),new Set(a.get(`[...courseIds(courses.${lang})]`)));
        for(const l of a.lessons){
            assert.ok(l.id.startsWith(lang+"-"),l.id);
            const session=new a.E.Session(l);
            const regular=!l.type;
            if(regular){
                counts.regular++;
                assert.equal(session.practice.length,12,l.id);
                assert.equal(session.exam.length,17,l.id);
                assert.equal(session.total,20,l.id);
                assert.ok(l.planWords.length>=9,l.id);
                assert.ok(l.content.includes("Zo bouw je zelf een zin")&&l.content.includes("Oefenzinnen met uitspraak"),l.id);
                assert.ok(new Set(session.exam.map(q=>q.type)).size>=7,l.id);
                assert.ok(l.planWords.every(w=>w.pron&&w.language===lang),l.id);
                const theory=N(l.content.replace(/<[^>]+>/g," ").replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,"&").replace(/&quot;/g,'"'));
                for(const q of [...session.practice,...session.exam]){
                    assert.ok(!q.direction?.includes("Italiaans")&&!q.prompt.includes("Italiaans"),l.id+" "+q.prompt);
                    if(q.type==="choice"||q.type==="dialogue")assert.equal(q.options.length,4,l.id+" "+q.id);
                    for(const m of q.material){
                        assert.equal(m.language,lang);
                        assert.ok(theory.includes(N(m.target)),l.id+" niet behandeld: "+m.target);
                        assert.ok(theory.includes(N(m.nl)),l.id+" niet behandeld: "+m.nl);
                    }
                }
            }else if(l.type==="review"){
                counts.review++;assert.equal(session.practice.length,8,l.id);assert.equal(session.exam.length,16,l.id);
                assert.ok(l.content.includes("Onthoud:")&&l.content.includes("Voorbeeld:"),l.id);
            }else if(l.isRiverFinal){
                counts.final++;assert.equal(session.exam.length,l.riverId==="basic"?70:55,l.id);
            }else{
                counts.checkpoint++;assert.equal(session.exam.length,25,l.id);
            }
            session.start();
            while(session.phase==="practice"){session.submit(answer(session.question));assert.ok(session.next(),l.id);}
            assert.ok(session.startExam(),l.id);
            while(session.phase==="exam"){
                const q=session.question;
                if(q.typoReject?.length&&q.accepted)
                    for(const wrong of q.typoReject)if(!q.accepted.some(x=>N(x)===N(wrong)))assert.equal(a.E.evaluate(q,wrong).earned,0,l.id+" bekende grammaticale fout");
                if(q.accepted&&q.type!=="order")
                    for(const alternative of q.accepted)assert.equal(a.E.evaluate(q,alternative).earned,1,l.id+" alternatief "+alternative);
                session.submit(answer(q));session.next();
            }
            assert.equal(session.score.percent,100,l.id);
            assert.equal(session.score.passed,true,l.id);
        }
    }
    assert.deepEqual(counts,{regular:325,review:65,checkpoint:65,final:20});
    assert.deepEqual(a.errors,[]);
});

test("nieuwe cursussen ontgrendelen themarivieren na de eigen Basisrivier, niet na andere talen",()=>{
    const a=init();
    for(const lang of ["de","fr","es","pt","sv"]){
        a.c.selectLanguage(lang);
        assert.equal(a.get("riverUnlocked(riverRoutes[0])"),true,lang);
        for(const id of ["holiday","work","leisure"]){
            const r=a.get(`riverRoutes.find(r=>r.id==="${id}")`);
            assert.equal(a.c.riverUnlocked(r),false,lang+" "+id);
            assert.equal(a.c.OctunoRiverArt.access(lang,r,false),"preview");
        }
        const ids=a.lessons.filter(l=>l.riverId==="basic").map(l=>l.id);
        a.store.set("octuno_"+lang+"_progress_v1",JSON.stringify(ids));
        a.c.selectLanguage("it");a.c.selectLanguage(lang);
        assert.equal(a.get("completedLessons.length"),29,lang);
        for(const id of ["holiday","work","leisure"]){
            const r=a.get(`riverRoutes.find(r=>r.id==="${id}")`);
            assert.equal(a.c.riverUnlocked(r),true,lang+" "+id);
            assert.equal(a.c.OctunoRiverArt.access(lang,r,true),"play");
            assert.equal(a.c.isUnlocked(a.lessons.indexOf(r.route[0])),true,lang+" "+id);
        }
    }
    a.c.selectLanguage("it");
    assert.equal(a.get("completedLessons.length"),0);
    assert.deepEqual(a.errors,[]);
});

// Controleer de daadwerkelijk opgeslagen PNG-pixels, zonder externe packages.
test("alle 28 riviergrondtegels zijn kleiner en sluiten aan beide assen naadloos aan",()=>{
    const a=init(),art=a.c.OctunoRiverArt;
    const tiles=[
        "assets/worlds/italian/rivers/tuscany/terrain/grass-tile.png",
        "assets/worlds/italian/rivers/holiday/terrain/sand-shells-tile.png",
        "assets/worlds/italian/rivers/work/terrain/work-paving-tile.png",
        "assets/worlds/italian/rivers/leisure/terrain/leisure-park-tile.png",
    ];
    for(const lang of ["en","de","fr","es","pt","sv"])
        for(const river of ["basic","holiday","work","leisure"])
            tiles.push(art.get(lang,river).ground);
    assert.equal(new Set(tiles).size,28);
    const inflate=require("node:zlib").inflateSync;
    const paeth=(a,b,c)=>{
        const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
        return pa<=pb&&pa<=pc?a:pb<=pc?b:c;
    };
    for(const file of tiles){
        const png=fs.readFileSync(path.join(base,file));
        const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
        assert.equal(w,288,file);
        assert.equal(h,file.includes("/italian/")&&!file.includes("/tuscany/")?288:192,file);
        // 8 bits per kanaal, ondoorzichtig RGB, zonder interlace.
        assert.deepEqual([png[24],png[25],png[28]],[8,2,0],file);
        const idat=[];
        for(let i=8;i<png.length;){
            const len=png.readUInt32BE(i),type=png.toString("ascii",i+4,i+8);
            if(type==="IDAT")idat.push(png.subarray(i+8,i+8+len));
            i+=len+12;
        }
        const raw=inflate(Buffer.concat(idat)),stride=w*3,decoded=Buffer.alloc(stride*h);
        assert.equal(raw.length,(stride+1)*h,file);
        for(let y=0;y<h;y++){
            const start=y*(stride+1),filter=raw[start];
            assert.ok(filter<=4,file);
            for(let x=0;x<stride;x++){
                const i=y*stride+x,l=x>=3?decoded[i-3]:0,u=y?decoded[i-stride]:0,
                    ul=y&&x>=3?decoded[i-stride-3]:0;
                decoded[i]=(raw[start+1+x]+[0,l,u,Math.floor((l+u)/2),paeth(l,u,ul)][filter])&255;
            }
        }
        assert.ok(decoded.subarray(0,stride).equals(decoded.subarray((h-1)*stride)),file+" boven/onder");
        for(let y=0;y<h;y++){
            const i=y*stride;
            assert.ok(decoded.subarray(i,i+3).equals(decoded.subarray(i+stride-3,i+stride)),file+" links/rechts");
            for(let x=0;x<w/2;x++){
                const j=i+x*3,k=i+(w-1-x)*3;
                assert.ok(decoded[j]===decoded[k]&&decoded[j+1]===decoded[k+1]&&decoded[j+2]===decoded[k+2],file+" halve grondtegel");
            }
        }
        for(let y=0;y<h/2;y++)
            assert.ok(decoded.subarray(y*stride,(y+1)*stride).equals(decoded.subarray((h-1-y)*stride,(h-y)*stride)),file+" halve grondtegel verticaal");
        assert.ok(new Set(decoded).size>16,file+" bevat werkelijk terreintextuur");
    }
    const map=read("js/river-map.js");
    for(const file of tiles.slice(0,4))
        assert.ok(map.includes(path.basename(file)),file+" wordt gebruikt");
    assert.equal(read("app/src/main/assets/js/river-map.js"),map);
    assert.equal(read("app/src/main/assets/js/river-art.js"),read("js/river-art.js"));
});

test("alle 475 nieuwe lesonderdelen speelbaar via echte lesknoppen in DOM-fixture",()=>{
    const a=init([],true);
    for(const lang of ["de","fr","es","pt","sv"]){
        a.c.selectLanguage(lang);
        for(const [i,l] of a.lessons.entries()){
            const {practice,exam}=a.E.adapt(l);
            a.c.openLesson(i);
            assert.equal(a.host.dataset.phase,"theory",l.id);
            if(practice.length){
                a.click("Start oefenen");
                for(const q of practice){try{a.feed(q);}catch(error){throw new Error(l.id+" oefening "+q.id,{cause:error});}}
            }else a.click("Verder naar de toets");
            a.click("Start eindtoets");
            for(const q of exam){try{a.feed(q);}catch(error){throw new Error(l.id+" toets "+q.id,{cause:error});}}
            assert.equal(a.host.dataset.phase,"result",l.id);
            assert.ok(a.host.textContent.includes("100%"),l.id);
            assert.equal(a.host.querySelector(".oe-review").querySelectorAll("details").length,exam.length,l.id);
            assert.equal(a.host.children[a.host.children.length-1],a.host.querySelector(".oe-actions"),l.id);
        }
        assert.equal(a.store.has("octuno_"+lang+"_progress_v1"),false,lang+" testmodus mag niet opslaan");
        assert.equal(a.get("completedLessons.length"),95,lang+" voortgang blijft alleen in het geheugen");
    }
    assert.deepEqual(a.errors,[]);
});

test("getallen en kleine typefouten in vijf nieuwe talen hebben duidelijke prompts en punten",()=>{
    const a=init([],true);
    const examples={de:["Schlüssel","Schlüsel"],fr:["bibliothèque","bibliothèqe"],es:["bicicleta","bicileta"],pt:["trabalho","trablho"],sv:["bibliotek","biblotek"]};
    for(const [lang,[correct,typo]] of Object.entries(examples)){
        a.get(`setCourse("${lang}")`);
        const l=a.lessons[0],qs=[...l.engine.practice,...l.engine.exam];
        const numbers=qs.filter(q=>q.prompt.startsWith("Schrijf dit getal voluit"));
        assert.ok(numbers.length>=2,lang);
        for(const q of numbers){
            assert.match(q.prompt,/\n\d+$/);
            assert.equal(a.E.evaluate(q,q.accepted[0]).earned,1);
            assert.equal(a.E.evaluate(q,q.prompt.split("\n").at(-1)).earned,0);
        }
        const q={id:"typ",type:"translation",prompt:"Vertaal",accepted:[correct],answerLanguage:lang};
        assert.equal(a.E.evaluate(q,typo).earned,.5,lang);
        assert.equal(a.E.evaluate(q,correct).earned,1,lang);
    }
});


// Lees de echte RGBA-pixels van elk eindstad-PNG. Een open kanaal mag
// niet slechts blauw geschilderd zijn: onderliggende waterpixels moeten
// door de hele hoogte zichtbaar blijven.
test("20 unieke eindstad-PNG's hebben twee getekende oevers en een volledig transparant kanaal",()=>{
    const a=init(),art=a.c.OctunoRiverArt,inflate=require("node:zlib").inflateSync;
    const seen=new Set(),crc=new Set();
    const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
    for(const lang of ["de","fr","es","pt","sv"]){
        for(const river of ["basic","holiday","work","leisure"]){
            const theme=art.get(lang,river);
            assert.equal(theme.openCanal,true);
            assert.ok(theme.finalCity.startsWith(theme.directory));
            seen.add(theme.finalCity);
            const png=fs.readFileSync(path.join(base,theme.finalCity)),w=png.readUInt32BE(16),h=png.readUInt32BE(20);
            crc.add(require("node:crypto").createHash("sha256").update(png).digest("hex"));
            assert.deepEqual([w,h,png[24],png[25],png[28]],[700,456,8,6,0],theme.finalCity);
            const data=[];
            for(let i=8;i<png.length;){
                const len=png.readUInt32BE(i),type=png.toString("ascii",i+4,i+8);
                if(type==="IDAT")data.push(png.subarray(i+8,i+8+len));
                i+=len+12;
            }
            const raw=inflate(Buffer.concat(data)),stride=w*4,decoded=Buffer.alloc(stride*h);
            assert.equal(raw.length,(stride+1)*h,theme.finalCity);
            for(let y=0;y<h;y++){
                const start=y*(stride+1),filter=raw[start];
                for(let x=0;x<stride;x++){
                    const i=y*stride+x,l=x>=4?decoded[i-4]:0,u=y?decoded[i-stride]:0,ul=y&&x>=4?decoded[i-stride-4]:0;
                    decoded[i]=(raw[start+1+x]+[0,l,u,Math.floor((l+u)/2),paeth(l,u,ul)][filter])&255;
                }
            }
            let left=0,right=0;
            for(let y=0;y<h;y++)for(let x=0;x<w;x++){
                const alpha=decoded[y*stride+x*4+3];
                if(x>=230&&x<470)assert.equal(alpha,0,theme.finalCity+" kanaal "+x+","+y);
                else if(alpha>127){if(x<230)left++;else right++;}
            }
            assert.ok(left>20000&&right>20000,theme.finalCity+" beide oevers getekend");
        }
    }
    assert.equal(seen.size,20);
    assert.equal(crc.size,20);
    assert.equal(art.get("en","basic").openCanal,false);
    assert.equal(art.get("it","basic"),null);
});

test("beta: eerste bezoek, dagdoel, streak met gister/onderbreking en taalwissel",()=>{
    const a=init(),B=a.c.OctunoBeta;
    assert.equal(a.ids.get("betaIntro").classList.contains("hidden"),false);
    B.changeGoal(2);
    a.c.selectLanguage("it");
    a.c.showPage("languages");
    assert.equal(a.ids.get("betaIntro").classList.contains("hidden"),true);
    assert.deepEqual(JSON.parse(JSON.stringify(B.statistics({"2026-12-27":1,"2026-12-28":2,"2026-12-29":1},"2026-12-30"))),{today:0,current:3,longest:3,learnedDays:3});
    assert.equal(B.statistics({"2026-12-27":1,"2026-12-28":1},"2026-12-30").current,0);
    assert.equal(B.statistics({"2026-12-29":1,"2026-12-30":1,"2026-12-31":1},"2026-12-30").current,2);
    B.recordDay(new Date(2026,11,30));B.recordDay(new Date(2026,11,30));
    a.c.selectLanguage("en");
    const saved=JSON.parse(a.store.get("octuno_beta_v1"));
    assert.equal(saved.goal,2);assert.equal(saved.days["2026-12-30"],2);
    assert.deepEqual(a.errors,[]);
});

test("beta: woordenboek gebruikt alleen behaalde gewone lessen en bronuitspraak, voor alle zeven talen",()=>{
    const a=init();
    for(const lang of ["it","en","de","fr","es","pt","sv"]){
        a.c.selectLanguage(lang);
        assert.equal(a.c.OctunoBeta.activeVocabulary().length,0,lang);
        a.get("completedLessons=[0]");
        const items=a.c.OctunoBeta.activeVocabulary();
        assert.ok(items.length>8,lang);
        assert.ok(items.some(w=>w.pronunciations.length),lang);
        assert.ok(items.every(w=>w.lessons.length===1&&w.lessons[0]===a.lessons[0].title),lang);
        a.c.showPage("dictionary");
        assert.ok(a.ids.get("betaWordList").textContent.includes(items[0].target));
        a.ids.get("betaWordSearch").value="zzzz geen woord";
        a.ids.get("betaWordSearch").oninput();
        assert.ok(a.ids.get("betaWordList").textContent.includes("Geen woorden"));
    }
    assert.deepEqual(a.errors,[]);
});

test("beta: echte les registreert oefenfout en eindtoets pas bij resultaat; herhaling ruimt fout op",()=>{
    const a=init(),B=a.c.OctunoBeta;
    const {practice,exam}=a.E.adapt(a.lessons[0]);
    a.c.openLesson(0);a.click("Start oefenen");
    a.feed(practice[0],true);
    assert.equal(B.pending().length,1);
    for(const q of practice.slice(1))a.feed(q);
    a.click("Start eindtoets");
    a.feed(exam[0],true);
    assert.equal(B.pending().length,1,"toets geeft nog geen fouten prijs");
    for(const q of exam.slice(1))a.feed(q);
    assert.equal(B.pending().length,2);
    assert.ok(JSON.parse(a.store.get("octuno_it_progress_v1")).includes("it-001"));
    assert.equal(Object.values(JSON.parse(a.store.get("octuno_beta_v1")).days)[0],1);
    const before=a.store.get("octuno_it_progress_v1");
    a.c.selectLanguage("en");assert.equal(B.pending().length,0);
    a.c.selectLanguage("it");assert.equal(B.pending().length,2);
    // Herstel beide eerder gemaakte fouten met volledige punten.
    for(const item of B.pending()){
        const result=a.E.evaluate(item.q,answer(item.q));
        B.track("it",item.ref.lesson,item.ref.stage,{...result,question:item.q});
    }
    assert.equal(B.pending().length,0);
    assert.equal(a.store.get("octuno_it_progress_v1"),before);
    assert.deepEqual(a.errors,[]);
});

test("beta: foutenherhaling via echte knoppen, doel telt, voortgang blijft gelijk",()=>{
    const a=init(),B=a.c.OctunoBeta,lesson=a.lessons[0];
    const q=lesson.engine.practice.find(q=>q.type==="choice");
    B.track("it",lesson.id,"practice",{question:q,earned:0,total:1});
    a.c.showPage("practice");
    const host=a.ids.get("betaReviewHost");
    const click=label=>{
        const button=host.querySelectorAll("button").find(b=>b.textContent===label&&!b.disabled&&!b.hidden);
        assert.ok(button,label);button.click();
    };
    click("Start herhaling (1 opdracht)");
    click(q.options[q.correctIndex]);click("Controleer antwoord");
    assert.equal(B.pending().length,0);
    click("Bekijk resultaat");
    assert.ok(host.textContent.includes("1 van 1"));
    assert.equal(Object.values(JSON.parse(a.store.get("octuno_beta_v1")).days)[0],1);
    assert.deepEqual(JSON.parse(a.store.get("octuno_it_progress_v1")),[]);
    assert.deepEqual(a.errors,[]);
});

test("beta: back-up samenvoegen over talen, beschadigde import wijzigt niets en testmodus blijft privé",()=>{
    const a=init(["it-001"]),B=a.c.OctunoBeta;
    a.c.selectLanguage("en");
    const q=a.lessons[0].engine.practice[0];
    B.track("en",a.lessons[0].id,"practice",{question:q,earned:0,total:1});
    B.changeGoal(3);B.recordDay(new Date(2026,11,30));
    const backup=B.exportData();
    const b=init(["it-002"],false,{"octuno_active_language_v1":"de"});
    b.c.OctunoBeta.importData(backup);
    assert.deepEqual(JSON.parse(b.store.get("octuno_it_progress_v1")),["it-002","it-001"]);
    b.c.selectLanguage("en");assert.equal(b.c.OctunoBeta.pending().length,1);
    const old=b.store.get("octuno_beta_v1");
    const bad=JSON.parse(backup);bad.progress.fr=["foute-id"];
    assert.throws(()=>b.c.OctunoBeta.importData(JSON.stringify(bad)));
    assert.equal(b.store.get("octuno_beta_v1"),old);
    b.c.OctunoBeta.importData(backup);assert.equal(JSON.parse(b.store.get("octuno_beta_v1")).days["2026-12-30"],1);
    const t=init([],true);t.c.OctunoBeta.recordDay();t.c.OctunoBeta.track("it","it-001","practice",{question:t.lessons[0].engine.practice[0],earned:0,total:1});
    assert.equal(t.store.has("octuno_beta_v1"),false);
    assert.ok(read("js/app.js").includes("const OCTUNO_TEST_MODE = false;"));
    assert.ok(!read("js/app.js").includes("OCTUNO_TEST_PASSWORD"));
});
