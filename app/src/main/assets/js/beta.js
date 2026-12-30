/* Octuno beta: persoonlijke leergids, dagdoel, woordenboek, fouten en back-up.
 * Geen netwerkverzoeken; verwijs naar de stabiele les/vragen-ID's.
 */
(function(root){
    "use strict";
    const E=root.OctunoLessons, KEY="octuno_beta_v1", VERSION="2.0-beta1";
    const langs=Object.keys(root.OctunoCourses);
    const get=id=>document.getElementById(id);
    const blank=()=>({goal:1,guide:true,days:{},mistakes:{},perfect:{}});
    const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
    const dateKey=(date=new Date())=>date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
    const dayNumber=key=>Date.parse(key+"T00:00:00Z")/86400000;
    const validDay=key=>/^\d{4}-\d{2}-\d{2}$/.test(key)&&Number.isFinite(dayNumber(key))&&new Date(dayNumber(key)*86400000).toISOString().slice(0,10)===key;
    const safeId=x=>typeof x==="string"&&/^[a-zA-Z0-9_-]{1,120}$/.test(x);
    const mistakeKey=(lesson,stage,id)=>lesson+"|"+stage+"|"+id;
    function sanitize(raw,strict=false){
        if(!object(raw))throw Error("Ongeldige persoonlijke gegevens.");
        const s=blank();
        if([1,2,3].includes(raw.goal))s.goal=raw.goal;
        if(typeof raw.guide==="boolean")s.guide=raw.guide;
        if(strict&&(!object(raw.days)||!object(raw.mistakes)||!object(raw.perfect)||![1,2,3].includes(raw.goal)||typeof raw.guide!=="boolean"))throw Error("De back-up mist gegevens.");
        if(object(raw.days)){
            for(const [d,n] of Object.entries(raw.days)){
                if(validDay(d)&&Number.isInteger(n)&&n>=1&&n<=10000)s.days[d]=n;
                else if(strict)throw Error("Ongeldige leerhistorie.");
            }
        }
        for(const lang of langs){
            const m=object(raw.mistakes)&&Array.isArray(raw.mistakes[lang])?raw.mistakes[lang]:[];
            const ids=courseIds(root.OctunoCourses[lang]), seen=new Set(), list=[];
            for(const item of m){
                const ok=object(item)&&ids.has(item.lesson)&&["practice","exam"].includes(item.stage)&&safeId(item.question);
                if(!ok){if(strict)throw Error("Onbekende foutopdracht in back-up.");continue;}
                const key=mistakeKey(item.lesson,item.stage,item.question);
                if(!seen.has(key)){seen.add(key);list.push({lesson:item.lesson,stage:item.stage,question:item.question});}
            }
            if(list.length)s.mistakes[lang]=list;
            const p=object(raw.perfect)&&Array.isArray(raw.perfect[lang])?raw.perfect[lang]:[];
            const known=p.filter(id=>ids.has(id));
            if(strict&&known.length!==p.length)throw Error("Onbekende prestatie in back-up.");
            if(known.length)s.perfect[lang]=[...new Set(known)];
        }
        return s;
    }
    let state, storageIssue=false;
    function load(){
        if(state)return state;
        try{state=sanitize(JSON.parse(localStorage.getItem(KEY)||"{}"));}
        catch{state=blank();storageIssue=true;}
        return state;
    }
    function save(){
        if(OCTUNO_TEST_MODE)return;
        try{localStorage.setItem(KEY,JSON.stringify(load()));storageIssue=false;}
        catch{storageIssue=true;}
    }
    function status(message){
        const n=get("betaSettingsStatus");
        if(n)n.textContent=message;
    }
    function changeGoal(n){if([1,2,3].includes(n)){load().goal=n;save();renderStats();}}
    function recordDay(date=new Date()){
        if(OCTUNO_TEST_MODE)return;
        const d=dateKey(date),s=load();
        s.days[d]=Math.min(10000,(s.days[d]||0)+1);save();
    }
    function statistics(days,today=dateKey()){
        const now=dayNumber(today);
        const numbers=Object.keys(days).filter(k=>validDay(k)&&days[k]>0&&dayNumber(k)<=now).map(dayNumber).sort((a,b)=>a-b);
        let longest=0,run=0,last=-Infinity;
        for(const day of numbers){run=day===last+1?run+1:1;longest=Math.max(longest,run);last=day;}
        return {today:days[today]||0,current:last>=now-1?run:0,longest,learnedDays:numbers.length};
    }
    function track(lang,lesson,stage,result){
        if(OCTUNO_TEST_MODE||!result?.question)return;
        const s=load(), items=s.mistakes[lang]||(s.mistakes[lang]=[]);
        const question=result.question.id;
        const i=items.findIndex(x=>x.lesson===lesson&&x.stage===stage&&x.question===question);
        if(result.earned<result.total&&i<0)items.push({lesson,stage,question});
        if(result.earned===result.total&&i>=0)items.splice(i,1);
        save();
    }
    function recordResult(lang,lesson,result,results){
        if(OCTUNO_TEST_MODE)return;
        for(const r of results)track(lang,lesson,"exam",r);
        const s=load();
        if(result.percent===100){
            const list=s.perfect[lang]||(s.perfect[lang]=[]);
            if(!list.includes(lesson))list.push(lesson);
        }
        recordDay();
    }
    // Haal alleen behandelde woordenschat uit voltooide gewone lessen.
    // Gebruik de uitspraak uit het bronmateriaal, niet een nieuwe vertaling.
    function vocabulary(lessonList,ids){
        const words=new Map();
        const add=(target,nl,pron,title)=>{
            target=String(target||"").trim();nl=String(nl||"").trim();pron=String(pron||"").trim();
            if(!target||!nl)return;
            const key=target.normalize("NFC").toLocaleLowerCase();
            let item=words.get(key);
            if(!item){item={target,meanings:[],pronunciations:[],lessons:[]};words.set(key,item);}
            if(!item.meanings.includes(nl))item.meanings.push(nl);
            if(pron&&!item.pronunciations.includes(pron))item.pronunciations.push(pron);
            if(!item.lessons.includes(title))item.lessons.push(title);
        };
        for(const l of lessonList){
            if(!ids.has(l.id)||l.type==="review"||l.type==="checkpoint-test")continue;
            if(l.planWords?.length){for(const r of l.planWords)add(r.it??r.text,r.nl,r.pron,l.title);}
            else{
                const holder=document.createElement("div");holder.innerHTML=l.content||"";
                for(const row of holder.querySelectorAll(".word")){
                    add(row.querySelector(".italian")?.textContent,row.querySelector(".translation")?.textContent,row.querySelector(".ipa")?.textContent,l.title);
                }
            }
        }
        return [...words.values()].sort((a,b)=>a.target.localeCompare(b.target,activeLanguage));
    }
    function activeVocabulary(){return vocabulary(lessons,new Set(completedLessons.map(i=>lessons[i]?.id)));}
    function guide(message,mascot=activeCourse.mascot,force=false){
        const box=E.el("div",undefined,"beta-guide");
        if(!load().guide&&!force){box.classList.add("hidden");return box;}
        const img=E.el("img");img.src=mascot;img.alt="Octuno";img.className="beta-guide-mascot";
        const bubble=E.el("div",undefined,"beta-bubble");
        bubble.append(E.el("strong","Octuno"),E.el("p",message));
        box.append(img,bubble);return box;
    }
    function refreshGuide(id,message,force=false){
        const host=get(id);if(host)host.replaceChildren(guide(message,activeCourse.mascot,force));
    }
    function lessonMessage(lesson){
        if(lesson.isRiverFinal)return "Dit is de grote rivierproef! Laat zien wat je op deze rivier hebt geleerd.";
        if(lesson.type==="checkpoint-test")return "Tijd voor de Brugwachtersproef. Lees de instructies en probeer het zonder hulp.";
        if(lesson.type==="review")return "Welkom in de Taalhaven! Hier halen we samen de belangrijkste stof nog eens op.";
        return "We gaan aan de slag met "+lesson.title.toLocaleLowerCase("nl-NL")+". Lees eerst de uitleg; fouten maken mag!";
    }
    function riverWelcome(river,preview=false){
        if(!river)return;
        refreshGuide("betaRiverGuide",preview?"Welkom bij de "+river.name+"! Je kunt het landschap al bekijken. Speel de Basisrivier uit om hier lessen te volgen.":"Welkom op de "+river.name+"! Vaar langs de lesstenen, herhaal in de Taalhavens en bereik de eindstad.");
    }
    function renderStats(){
        const s=load(), stats=statistics(s.days);
        for(const id of ["betaHomeStats","betaProgressStats"]){
            const host=get(id);if(!host)continue;
            const title=E.el("h3","Dagelijks leerdoel");
            const row=E.el("div",undefined,"beta-stat-row");
            for(const [value,label] of [[stats.current,"dagen op rij"],[stats.longest,"record"],[stats.learnedDays,"leerdagen"]]){
                const cell=E.el("div",undefined,"beta-stat");cell.append(E.el("strong",String(value)),E.el("span",label));row.append(cell);
            }
            const track=E.el("progress");track.max=s.goal;track.value=Math.min(stats.today,s.goal);track.setAttribute("aria-label","Dagelijks leerdoel");
            host.replaceChildren(title,row,track,E.el("p",stats.today+" / "+s.goal+" leersessies vandaag"+(stats.today>=s.goal?" · Doel behaald!":""),"beta-small"));
            if(storageIssue)host.append(E.el("p","Lokale opslag is niet beschikbaar. Je nieuwe leergegevens zijn mogelijk niet bewaard.","beta-warning"));
        }
        const speech=get("betaHomeSpeech");
        if(speech)speech.textContent=stats.today>=s.goal?"Goed gedaan! Je hebt je leerdoel voor vandaag bereikt.":stats.current>0?"We zijn al "+stats.current+" dagen op rij onderweg! Zullen we verder leren?":"Klaar voor een nieuw taalavontuur? Kom, we gaan samen op pad!";
        get("betaHomeWelcome")?.classList.toggle("hidden",!s.guide);
    }
    function renderAchievements(){
        const host=get("betaAchievements");if(!host)return;
        const stats=statistics(load().days),ids=new Set(completedLessons.map(i=>lessons[i]?.id));
        const count=activeVocabulary().length, perfect=load().perfect[activeLanguage]||[];
        host.replaceChildren();
        const entries=[
            ["Eerste stap","Een gewone les behaald",lessons.some(l=>ids.has(l.id)&&l.type!=="review"&&l.type!=="checkpoint-test"),"lesson-complete.png"],
            ["Zeven dagen","7 dagen achter elkaar geleerd (alle talen)",stats.longest>=7,"trophy.png"],
            ["Woordenverzamelaar","100 woorden of uitdrukkingen in deze taal",count>=100,"book.png"],
            ["Foutloos","Een eindtoets met 100% in deze taal",perfect.length>0,"check.png"],
            ["Rivierkampioen","Een grote rivierproef behaald",lessons.some(l=>ids.has(l.id)&&l.isRiverFinal),"trophy.png"]
        ];
        for(const [name,desc,won,icon] of entries){
            const item=E.el("div",undefined,"beta-medal "+(won?"earned":"locked"));
            const img=E.el("img");img.src="assets/icons/"+(won?icon:"lock.png");img.alt="";
            const text=E.el("div");text.append(E.el("strong",name),E.el("p",desc,"beta-small"),E.el("span",won?"Behaald":"Nog te verdienen","beta-medal-status"));item.append(img,text);host.append(item);
        }
    }
    function renderDictionary(){
        const list=get("betaWordList"),search=get("betaWordSearch");if(!list||!search)return;
        const words=activeVocabulary();
        get("betaWordTitle").textContent="Woordenboek · "+activeCourse.name;
        search.value="";
        function draw(){
            const normalize=s=>String(s).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
            const query=normalize(search.value||"").trim();
            const filtered=words.filter(w=>normalize([w.target,...w.meanings,...w.pronunciations].join(" ")).includes(query));
            get("betaWordCount").textContent=filtered.length+" van "+words.length+" woorden en uitdrukkingen";
            list.replaceChildren();
            if(!words.length){list.append(E.el("p","Rond je eerste les af. De behandelde woorden verschijnen dan hier."));return;}
            if(!filtered.length){list.append(E.el("p","Geen woorden gevonden."));return;}
            let shown=0;
            function more(){
                const chunk=filtered.slice(shown,shown+80);shown+=chunk.length;
                for(const w of chunk){
                    const item=E.el("article",undefined,"beta-word");
                    item.append(E.el("strong",w.target),E.el("p",w.meanings.join(" · ")));
                    if(w.pronunciations.length)item.append(E.el("p","Uitspraak: "+w.pronunciations.join(" / "),"beta-pron"));
                    item.append(E.el("p",w.lessons.join(" · "),"beta-small"));list.append(item);
                }
                if(shown<filtered.length){
                    const button=E.button("Toon meer woorden",()=>{button.remove();more();},"secondary oe-primary");list.append(button);
                }
            }
            more();
        }
        search.oninput=draw;draw();
    }
    function pending(lang=activeLanguage){
        const items=load().mistakes[lang]||[], byId=new Map(compiledCourse(lang).lessons.map(l=>[l.id,l]));
        const output=[];
        for(const ref of items){
            const lesson=byId.get(ref.lesson);
            const q=lesson?.engine?.[ref.stage]?.find(q=>q.id===ref.question);
            if(q)output.push({ref,lesson,q});
        }
        return output;
    }
    let round=null;
    function reviewHome(){
        round=null;
        const host=get("betaReviewHost"),list=pending();
        host.replaceChildren(guide(list.length?"Van je fouten kun je veel leren. We oefenen ze nog een keer, zonder druk.":"Nog geen fouten om te oefenen. Na een les vind je hier de opdrachten die lastig waren."));
        host.append(E.el("p",list.length+(list.length===1?" openstaande opdracht · ":" openstaande opdrachten · ")+activeCourse.name,"beta-small"));
        if(list.length)host.append(E.button("Start herhaling ("+Math.min(10,list.length)+(list.length===1?" opdracht)":" opdrachten)"),()=>{
            round={language:activeLanguage,items:E.shuffle(list).slice(0,10),index:0,correct:0};reviewQuestion();
        },"oe-primary"));
        host.append(E.button("Naar lessen",()=>showPage("course"),"secondary oe-primary"));
    }
    function reviewQuestion(){
        const host=get("betaReviewHost"),r=round;
        if(!r||r.language!==activeLanguage)return;
        host.replaceChildren();
        if(r.index===r.items.length){
            recordDay();
            host.append(guide(r.correct===r.items.length?"Fantastisch! Alle herhaalde opdrachten zijn nu goed.":"Mooi geoefend! De opdrachten die nog lastig zijn bewaren we voor een volgende ronde."));
            host.append(E.el("h3",r.correct+" van "+r.items.length+(r.items.length===1?" opdracht helemaal goed":" opdrachten helemaal goed")),
                E.el("p","Deze herhaling verandert je lesscores of ontgrendelingen niet."),
                E.button("Terug naar oefenen",reviewHome,"oe-primary"));
            round=null;return;
        }
        const {ref,lesson,q}=r.items[r.index];
        host.append(E.el("p","Opdracht "+(r.index+1)+" / "+r.items.length+" · "+lesson.title,"beta-small"),E.el("h3",q.prompt,"oe-question"));
        const work=E.el("div"), feedback=E.el("div",undefined,"oe-feedback");
        feedback.setAttribute("role","status");
        let value,ready=false,checked=false;
        const next=E.button(r.index===r.items.length-1?"Bekijk resultaat":"Volgende opdracht",()=>{
            if(!checked||round!==r)return;
            r.index++;reviewQuestion();
        },"oe-primary");next.hidden=true;
        const check=E.button("Controleer antwoord",()=>{
            if(!ready||checked||round!==r)return;checked=true;
            const result=E.evaluate(q,value),correct=result.earned===result.total;
            if(correct)r.correct++;
            track(r.language,ref.lesson,ref.stage,{...result,question:q});
            work.querySelectorAll("button,input,textarea").forEach(n=>n.disabled=true);
            feedback.classList.add(correct?"oe-good":result.typo?"oe-typo":"oe-bad");
            feedback.append(guide(correct?"Helemaal goed!":"Bijna, of nog even proberen. Deze opdracht blijft in je oefenlijst."),
                E.el("p","Juiste antwoord(en): "+result.expected,"oe-multiline"));
            if(q.explanation)feedback.append(E.el("p",q.explanation));
            check.hidden=true;next.hidden=false;next.focus({preventScroll:true});feedback.scrollIntoView({block:"nearest"});
        },"oe-primary");check.disabled=true;
        host.append(work,feedback,check,next);
        E.renderers[q.type](q,work,(v,valid)=>{value=v;ready=valid;check.disabled=!valid;},()=>check.click());
        host.scrollIntoView({block:"start"});
    }
    function exportData(){
        const progress={};
        for(const lang of langs){
            const valid=courseIds(root.OctunoCourses[lang]);
            progress[lang]=[...new Set(getProgressIds(lang).filter(id=>valid.has(id)))];
        }
        return JSON.stringify({format:"octuno-backup-v1",activeLanguage,progress,personal:load()});
    }
    function importData(text){
        if(typeof text!=="string"||text.length>2000000)throw Error("Back-up is te groot of ontbreekt.");
        let backup;try{backup=JSON.parse(text);}catch{throw Error("Dit is geen geldige Octuno-back-up.");}
        if(!object(backup)||backup.format!=="octuno-backup-v1"||!langs.includes(backup.activeLanguage)||!object(backup.progress))throw Error("Dit is geen geldige Octuno-back-up.");
        const imported=sanitize(backup.personal,true),s=load(),merged=JSON.parse(JSON.stringify(s)),writes=new Map();
        merged.goal=imported.goal;merged.guide=imported.guide;
        for(const [date,n] of Object.entries(imported.days))merged.days[date]=Math.max(merged.days[date]||0,n);
        for(const lang of langs){
            const valid=courseIds(root.OctunoCourses[lang]),incoming=backup.progress[lang];
            if(!Array.isArray(incoming)||incoming.some(id=>!valid.has(id)))throw Error("Onbekende les in de back-up voor "+root.OctunoCourses[lang].name+".");
            const union=[...new Set([...getProgressIds(lang).filter(id=>valid.has(id)),...incoming])];
            writes.set("octuno_"+lang+"_progress_v1",JSON.stringify(union));
            const incomingMistakes=imported.mistakes[lang]||[];
            if(incomingMistakes.length){
                const byId=new Map(compiledCourse(lang).lessons.map(l=>[l.id,l]));
                if(incomingMistakes.some(ref=>!byId.get(ref.lesson)?.engine?.[ref.stage]?.some(q=>q.id===ref.question)))
                    throw Error("Onbekende foutopdracht in de back-up voor "+root.OctunoCourses[lang].name+".");
            }
            const mistakes=[...(s.mistakes[lang]||[]),...incomingMistakes];
            merged.mistakes[lang]=[...new Map(mistakes.map(x=>[mistakeKey(x.lesson,x.stage,x.question),x])).values()];
            merged.perfect[lang]=[...new Set([...(s.perfect[lang]||[]),...(imported.perfect[lang]||[])])];
        }
        writes.set(KEY,JSON.stringify(merged));
        // Bereid eerst alle waarden voor; een mislukte schrijfactie draait
        // indien mogelijk de al uitgevoerde wijzigingen terug.
        if(OCTUNO_TEST_MODE)throw Error("Importeren is niet beschikbaar in de testmodus.");
        const old=new Map();try{
            for(const k of writes.keys())old.set(k,localStorage.getItem(k));
            for(const [k,v] of writes)localStorage.setItem(k,v);
        }catch{
            for(const [k,v] of old)try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch{}
            throw Error("Opslaan is mislukt. Bewaar je back-up en probeer het opnieuw.");
        }
        state=merged;storageIssue=false;loadProgress();updateHomeProgress();renderLessons();renderStats();
    }
    function settings(){
        const s=load();
        get("betaGoal").value=String(s.goal);get("betaGuideToggle").checked=s.guide;
        get("betaBackup").value="";status("");
        get("betaVersion").textContent=VERSION;
        if(storageIssue)status("Lokale opslag is mogelijk niet beschikbaar.");
    }
    function chooseGoal(value){changeGoal(Number(value));status(storageIssue?"Instelling kon niet worden opgeslagen.":"Leerdoel opgeslagen.");}
    function toggleGuide(value){load().guide=!!value;save();status(storageIssue?"Instelling kon niet worden opgeslagen.":"Instelling opgeslagen.");}
    function makeBackup(){
        const field=get("betaBackup");field.value=exportData();field.focus();field.select();
        status("Back-up klaar. Kopieer de volledige tekst naar een veilige plek.");
    }
    async function copyBackup(){
        const field=get("betaBackup");if(!field.value)makeBackup();
        field.focus();field.select();
        try{
            if(root.navigator?.clipboard?.writeText){await root.navigator.clipboard.writeText(field.value);status("Back-up gekopieerd.");return;}
        }catch{}
        try{if(document.execCommand?.("copy")){status("Back-up gekopieerd.");return;}}catch{}
        status("De tekst is geselecteerd. Gebruik Kopiëren op je telefoon of Ctrl+C.");
    }
    function restoreBackup(){
        const text=get("betaBackup").value;
        try{
            if(!root.confirm("Voortgang uit deze back-up samenvoegen met je huidige voortgang? Je dagdoel en Octuno-instelling worden overgenomen."))return;
            importData(text);settings();status("Back-up hersteld. Bestaande behaalde lessen zijn behouden.");
        }catch(e){status(e.message);}
    }
    function page(page){
        if(page!=="practice")round=null;
        if(page==="home"||page==="progress")renderStats();
        if(page==="progress")renderAchievements();
        if(page==="dictionary")renderDictionary();
        if(page==="practice")reviewHome();
        if(page==="settings")settings();
        if(page==="languages"){
            const intro=get("betaIntro");intro.classList.toggle("hidden",!!getSavedLanguage());
            get("betaIntroGoal").value=String(load().goal);
        }
        if(page==="course")riverWelcome(riverRoutes.find(r=>r.id===(root.octunoActiveRiver||"basic")));
    }
    root.OctunoBeta={VERSION,dateKey,statistics,vocabulary,activeVocabulary,track,recordResult,recordDay,guide,lessonMessage,riverWelcome,refreshGuide,renderStats,page,pending,exportData,importData,chooseGoal,toggleGuide,makeBackup,copyBackup,restoreBackup,changeGoal};
})(window);
