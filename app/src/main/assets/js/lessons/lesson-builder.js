/* Octuno 2.0 – zet de per-les geschreven lesplannen om naar interactieve
 * opdrachten. Alles is lokaal; de oorspronkelijke theorie blijft intact.
 * Les 1 behoudt zijn handgemaakte en door de gebruiker geteste opbouw.
 */
(function (root) {
    "use strict";
    const E = root.OctunoLessons, N = E.normalize;
    const plans = root.OctunoLessonPlans;
    const esc = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const uniq = items => {
        const seen = new Set();
        return items.filter(v=>{const key=N(v);if(!key||seen.has(key))return false;seen.add(key);return true;});
    };
    const tokens = s => s.trim().split(/\s+/);
    const wordCount = s => tokens(N(s)).length;
    const vocabVariants = (r, target, isSentence = false) => {
        const source = target === "it" ? [r.it,...(r.itAlt||[])] : [r.nl,...(r.nlAlt||[])];
        const variants = source.slice();
        if (target === "nl") {
            for(const a of source) {
                const plain=a.replace(/\s*\([^)]*\)\s*$/,"").trim();
                if (plain!==a) variants.push(plain);
                if (/^[^\s]+\s+of\s+[^\s]+[.!?]?$/i.test(a)) variants.push(...a.split(/\s+of\s+/i));
                // Veelvoorkomende gelijkwaardige voornaamwoorden.
                for (const [from,to] of [["jij","je"],["je","jij"],["wij","we"],["we","wij"],["zij","ze"],["ze","zij"],["jouw","je"]]) {
                    if (new RegExp("^"+from+"\\b","i").test(a)) variants.push(a.replace(new RegExp("^"+from+"\\b","i"),to));
                }
                if (isSentence) {
                    if (/\bje(?=\s*[?!]?$)/i.test(a)) variants.push(a.replace(/\bje(?=\s*[?!]?$)/i,"jij"));
                    if (/\bjij\b/i.test(a)) variants.push(a.replace(/\bjij\b/gi,"je"));
                    if (/^ik zou graag\b/i.test(a)) variants.push(a.replace(/^ik zou graag/i,"Ik wil graag").replace(/\s+willen([.!?]?)$/i,"$1"));
                    if (/^wij zouden graag\b/i.test(a)) variants.push(a.replace(/^wij zouden graag/i,"Wij willen graag").replace(/\s+willen([.!?]?)$/i,"$1"));
                    if (/\balstublieft\b/i.test(a)) variants.push(a.replace(/\balstublieft\b/gi,"alsjeblieft"));
                }
                if (/^hij\/zij\s/i.test(a)) variants.push(a.replace(/^hij\/zij/i,"hij"),a.replace(/^hij\/zij/i,"zij"));
                if (/^zijn of haar\s/i.test(a)) variants.push(a.replace(/^zijn of haar/i,"zijn"),a.replace(/^zijn of haar/i,"haar"));
            }
        } else if (r.language==="en") {
            // Engels vereist het onderwerp; nooit de Italiaanse regel voor
            // weglaten van ik/jij toepassen. Accepteer wel expliciet bekende
            // contracties en de schrijfwijze van samengestelde getallen.
            for(const a of source) {
                if(/\b(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-[a-z]+\b/i.test(a)) variants.push(a.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-([a-z]+)\b/gi,"$1 $2"));
                if(/\b(?:hundred|thousand) and\b/i.test(a)) variants.push(a.replace(/\b(hundred|thousand) and\b/gi,"$1"));
            }
        } else if (isSentence && (!r.language || r.language==="it")) {
            for(const a of source) {
                if (/^(io|tu|lui|lei|noi|voi|loro)\s/i.test(a)) variants.push(a.replace(/^(io|tu|lui|lei|noi|voi|loro)\s+/i,""));
                else if (/^ik\b/i.test(r.nl) && /^(sono|ho|vado|vorrei|posso|devo|voglio|parlo|lavoro|preferisco|prendo|suono|ascolto|abito|mangio|bevo|cammino|corro|faccio|gioco|so|inizio|finisco|guardo|esco|penso|visiterò|mangerò|parlerò)\b/i.test(a)) variants.push("Io "+a);
                else if (/^(wij|we)\b/i.test(r.nl) && /^(siamo|abbiamo|andiamo|lavoriamo|facciamo|possiamo|dobbiamo|vogliamo|giochiamo|mangiamo|portiamo)\b/i.test(a)) variants.push("Noi "+a);
            }
        }
        return uniq(variants);
    };
    const languageName = r => r.languageName || "Italiaans";
    const direction = (target,r) => target === "it" ? "Nederlands → "+languageName(r) : languageName(r)+" → Nederlands";
    function pairNote(r) { return r.it + " betekent: " + r.nl; }
    function choose(id,r,bank,target,kind="choice",isSentence=false) {
        const other = target==="it"?"nl":"it";
        const good=vocabVariants(r,target,isSentence);
        const otherGood=vocabVariants(r,other,isSentence);
        const overlap=(a,b)=>a.some(v=>b.some(w=>N(v)===N(w)));
        const hash = value => Array.from(value).reduce((h,c)=>(Math.imul(h,31)+c.codePointAt(0))>>>0,2166136261);
        const parts = new Set(N(r[target]).split(" "));
        const similarity = x => N(x[target]).split(" ").filter(t=>parts.has(t)).length;
        const alternatives=bank.filter(x=>x!==r && !overlap(vocabVariants(x,other,isSentence),otherGood) &&
            !overlap(vocabVariants(x,target,isSentence),good))
            .sort((a,b)=>similarity(b)-similarity(a)||hash(id+r.it+a.it)-hash(id+r.it+b.it)).map(x=>x[target]);
        // Wisselende, lesgebonden afleiders; de UI schudt de vier posities.
        const options=uniq([r[target],...alternatives]).slice(0,4);
        if(options.length<2)throw new Error("Onvoldoende antwoordopties: "+id+" / "+r.it);
        const prompt=kind==="dialogue" ?
            "Je bent in gesprek. Hoe zeg je wat hieronder staat?\n"+r.nl :
            (isSentence ? "Kies de passende vertaling:\n" : "Wat is de juiste vertaling van: ")+r[other];
        return {id,type:kind,prompt,options,correctIndex:0, explanation:pairNote(r), direction:direction(target,r)};
    }
    function translate(id,r,target,isSentence=false) {
        const other=target==="it"?"nl":"it";
        let prompt=(isSentence?"Vertaal de volledige zin of uitdrukking:\n":"Vertaal het woord of de uitdrukking:\n")+r[other];
        if(!isSentence && target==="it"){
            prompt=r.number!==undefined?"Schrijf dit getal voluit in "+languageName(r)+":\n"+r.number:prompt+"\nGebruik de vorm zoals geleerd.";
        }
        const q={id,type:"translation",prompt,accepted:vocabVariants(r,target,isSentence),direction:direction(target,r),explanation:pairNote(r)};
        if(r.language&&r.language!=="it"&&target==="it"){
            q.answerLanguage=r.language;
            q.typoReject=r.wrongSentences||[];
        }
        return q;
    }
    function match(id,rows) {
        return {id,type:"matching",prompt:"Koppel elk "+languageName(rows[0])+" woord of elke uitdrukking aan de Nederlandse betekenis.",
            pairs:rows.map(r=>[r.it,r.nl]),explanation:"Spreek de gekoppelde combinaties nog eens hardop uit."};
    }
    function order(id,r) {
        const ts=tokens(r.it);
        const canonical=N(r.it).split(" ").sort().join(" ");
        const accepted=uniq([r.it,...(r.itAlt||[]).filter(s=>N(s).split(" ").sort().join(" ")===canonical)]);
        // Tijdsbepalingen kunnen vaak ook aan het einde staan; accepteer deze
        // expliciete, veelvoorkomende andere volgorde zonder nieuwe woorden.
        if ((!r.language || r.language==="it") && /^(oggi|domani|stasera|ieri)\s/i.test(r.it) &&
            !/[?!]$/.test(r.it) && wordCount(r.it)>=3) {
            const reordered=[...ts.slice(1),ts[0]].join(" ");
            if(N(reordered).split(" ").sort().join(" ")===canonical)accepted.push(reordered);
        }
        return {id,type:"order",prompt:"Maak de geleerde zin of uitdrukking. Gebruik alle tegels.\n"+r.nl,tokens:ts,accepted:uniq(accepted),explanation:pairNote(r)};
    }
    function focusTask(id,f,rule,correction=false) {
        const ts=tokens(f.it), i=ts.findIndex(w=>N(w)===N(f.target));
        if(i<0)throw new Error("Ontbrekend focuswoord: "+id+" / "+f.it);
        const extra=ts[i].match(/[.,!?;:]+$/)?.[0]||"";
        ts[i]=(correction?f.wrong:"___")+extra;
        return {id,type:correction?"correction":f.type,
            prompt:correction?
            "Bedoeld wordt: "+f.nl+"\n"+ts.join(" ")+"\nVervang het verkeerde woord. Typ alleen het juiste woord.":
            "Bedoeld wordt: "+f.nl+"\n"+ts.join(" ")+"\nVul alleen de lege plek in, niet de hele zin.",
            accepted:uniq([f.target,...(f.accepted||[])]), explanation:f.it+" — "+f.nl+" "+rule,
            // Bewust strenger bij vervoegingen als de ingevoerde vorm precies
            // een verkeerde vorm is; geen halve punt voor die bekende fout.
            typoReject:uniq([f.wrong,...(f.typoReject||[])]),direction:direction("it",f),...(f.language?{answerLanguage:f.language}:{})};
    }
    function mergeRows(rows) {
        const seen=new Map(), out=[];
        for (const r of rows) {
            const key=N(r.it);
            if(!seen.has(key)){const copy={...r};seen.set(key,copy);out.push(copy);}
            else {
                const prev=seen.get(key);
                // Combineer synoniemen alleen bij dezelfde betekenis; bij een
                // identieke zin met een afwijkende vertaling blijft de eerste.
                if (N(prev.nl)===N(r.nl)) {
                    prev.itAlt=uniq([...(prev.itAlt||[]),...(r.itAlt||[])]);
                    prev.nlAlt=uniq([...(prev.nlAlt||[]),...(r.nlAlt||[])]);
                }
            }
        }
        return out;
    }
    const keyCache=new WeakMap();
    const keys = r => {
        if(!keyCache.has(r))keyCache.set(r,["it:"+N(r.it),"nl:"+N(r.nl),...(r.itAlt||[]).map(v=>"it:"+N(v)),...(r.nlAlt||[]).map(v=>"nl:"+N(v))]);
        return keyCache.get(r);
    };
    function createSelector(shared,seed) {
        const local=new Map();
        const n = (map,r) => Math.max(0,...keys(r).map(k=>map.get(k)||0));
        const score=r=>n(local,r)*1000+n(shared,r)*10;
        function take(r) {
            for(const k of keys(r)){local.set(k,(local.get(k)||0)+1);shared.set(k,(shared.get(k)||0)+1);}
            return r;
        }
        function ranked(rows) {
            // Geef nieuwe inhoud voorrang; bij gelijke dekking worden de
            // items gespreid over de hele woorden- of zinnenlijst.
            return rows.map((r,i)=>({r,i,tie:((i*37+seed)%Math.max(1,rows.length))}))
                .sort((a,b)=>score(a.r)-score(b.r)||a.tie-b.tie||a.i-b.i).map(x=>x.r);
        }
        function pick(rows,filter=()=>true) {
            const r=ranked(rows.filter(filter))[0];
            if(!r)throw new Error("Onvoldoende verschillende lesitems");
            return take(r);
        }
        function group(rows,size) {
            const out=[];
            while(out.length<size)out.push(pick(rows,r=>!out.some(v=>keys(v).some(k=>keys(r).includes(k)))));
            return out;
        }
        return {pick,group,has:r=>n(local,r)>0};
    }
    const material = r => r.language && r.language!=="it" ? {target:r.it,nl:r.nl,language:r.language} : {it:r.it,nl:r.nl};
    function withMaterial(q, rows) {
        return {...q,material:rows.map(material)};
    }
    function grid(rows) {
        return rows.map(r=>'<div class="word"><div class="italian">'+esc(r.it)+'</div><div class="ipa">'+esc(r.pron)+'</div><div class="translation">'+esc(r.nl)+'</div></div>').join("");
    }
    function build(lesson,plan,supplement=root.OctunoLessonVariations?.[lesson.id]) {
        if(!supplement)throw new Error("Variatieplan ontbreekt: "+lesson.id);
        // De oude Italiaanse data gebruikt it/itAlt. Nieuwe cursussen
        // leveren taalonafhankelijke text/alt aan; de adapter houdt het
        // gedeelde lessjabloon compatibel met bestaande lesbestanden.
        const row = r => lesson.language && lesson.language!=="it" ?
            {...r,it:r.text??r.it,itAlt:r.alt??r.itAlt,language:lesson.language,languageName:lesson.languageName,additional:true} : r;
        const words=mergeRows([...plan.words,...supplement.words].map(row));
        const ex=mergeRows([...plan.examples,...supplement.examples].map(row));
        const f=mergeRows([...plan.focus,...supplement.focus].map(row));
        // Een bekende verkeerde vervoeging mag geen halve punt opleveren
        // als de leerling de hele Engelse zin moet schrijven.
        if(lesson.language&&lesson.language!=="it"){
            for(const r of ex){
                const wrong=f.filter(item=>N(item.it)===N(r.it)).flatMap(item=>{
                    const ts=tokens(r.it),i=ts.findIndex(v=>N(v)===N(item.target));
                    if(i<0)return [];
                    return [item.wrong,...(item.typoReject||[])].map(w=>ts.map((t,j)=>j===i?w:t).join(" "));
                });
                r.wrongSentences=uniq(wrong);
            }
        }
        const rule=plan.rule;
        const ord=ex.filter(r=>wordCount(r.it)>=3&&wordCount(r.it)<=10);
        if(words.length<8||ex.length<9||f.length<4||ord.length<2)throw new Error("Onvoldoende afwisselende lesstof: "+lesson.id);
        const shared=new Map();
        const seed=Array.from(lesson.id).reduce((n,c)=>n+c.charCodeAt(0),0);
        // Selecteer examendoelen eerst, zodat de toets nooit meerdere
        // opdrachten over hetzelfde item krijgt zodra voldoende materiaal
        // voorhanden is. Bij oefenen is hooguit gerichte herhaling nodig.
        function makePhase(isExam) {
            const select=createSelector(shared,seed+(isExam?3:17));
            const F=()=>select.pick(f), S=()=>select.pick(ex), O=()=>select.pick(ord), W=()=>select.pick(words);
            const c=(id,r,bank,to,kind="choice",sentence=false)=>withMaterial(choose(id,r,bank,to,kind,sentence),[r]);
            const t=(id,r,to,sentence=false)=>withMaterial(translate(id,r,to,sentence),[r]);
            const g=(id,r,fix=false)=>withMaterial(focusTask(id,r,rule,fix),[r]);
            const o=(id,r)=>withMaterial(order(id,r),[r]);
            const m=(id,rows)=>withMaterial(match(id,rows),rows);
            const f1=F(),f2=F(),f3=F(),o1=O(),o2=isExam?O():null;
            const s1=S();
            // Bij voorstellen toetsen we expliciet ook het voorstellen van
            // een derde persoon, niet alleen het eigen naamkaartje.
            const s2=isExam&&lesson.id==="it-002"&&!select.has(ex.find(r=>r.it==="Lui si chiama Andrea."))
                ?select.pick(ex,r=>r.it==="Lui si chiama Andrea."):S();
            const s3=S(),s4=isExam?S():null;
            // Indien een les negen unieke zinscontexten telt, gebruik voor
            // de extra meerkeuzevraag een nog niet getoetst woord.
            const extra = isExam ? (ex.some(r=>!select.has(r))?{row:select.pick(ex,r=>!select.has(r)),sentence:true}:null):null;
            const pairs=select.group(words,4);
            if(isExam) return [
                c("e1",W(),words,"it"),m("e2",pairs),t("e3",W(),"nl"),
                g("e4",f1),c("e5",s1,ex,"nl","choice",true),o("e6",o1),
                t("e7",W(),"it"),g("e8",f2,true),c("e9",W(),words,"nl"),
                t("e10",W(),"nl"),g("e11",f3),
                c("e12",s2,ex,"it","dialogue",true),o("e13",o2),
                t("e14",W(),"it"),
                extra?c("e15",extra.row,ex,"it","choice",true):c("e15",W(),words,"it"),
                t("e16",s4,"it",true),t("e17",s3,"nl",true)
            ];
            return [
                c("p1",W(),words,"nl"),m("p2",pairs),c("p3",W(),words,"it"),
                t("p4",W(),"nl"),g("p5",f1),o("p6",o1),
                c("p7",s1,ex,"nl","choice",true),g("p8",f2,true),
                t("p9",W(),"it"),c("p10",s2,ex,"it","dialogue",true),
                t("p11",s3,"nl",true),g("p12",f3)
            ];
        }
        const exam=makePhase(true),practice=makePhase(false);
        // Herhaling kiest ook bewust andere zinnen en combineert de
        // nieuw geleerde stof met eerder aangeboden onderwerpen.
        const review=createSelector(shared,seed+29);
        lesson.reviewTranslations=["it","nl","it"].map((direction,i)=>{
            const r=review.pick(ex);
            return withMaterial(translate("rev-t"+(i+1),r,direction,true),[r]);
        });
        lesson.planWords=words;
        lesson.planRule=rule;
        lesson.engine={practice,exam};
        let content=lesson.content||"";
        content=content.replace(/<p>Oefen nu met tien meerkeuzevragen en vier vertaalzinnen\.<\/p>/g,"");
        // Nieuwe lesstof staat zichtbaar vóór de oefeningen. Geen nieuwe
        // woordenschat wordt pas als toetservaring geïntroduceerd.
        const focusKeys=new Set(f.map(x=>N(x.it)));
        const addWords=words.filter(r=>r.additional && !(lesson.id==="it-002" &&
            ["lui è","mi chiamo","ti chiami","lui si chiama","lei si chiama","ci chiamiamo","vi chiamate","si chiamano"].includes(r.it)));
        const addExamples=ex.filter(r=>r.additional||focusKeys.has(N(r.it)));
        lesson.content='<p class="oe-theory-tip"><strong>Leerdoel:</strong> '+esc(lesson.topic||lesson.title)+
            '. Lees de uitleg en uitdrukkingen hardop. Je oefent daarna eerst met feedback, dan volgt de eindtoets.</p>'+
            content+(addWords.length?'<h3>Extra woorden en uitdrukkingen</h3><div class="oe-theory-grid">'+grid(addWords)+'</div>':'')+
            '<h3>Zo bouw je zelf een zin</h3><div class="oe-theory-tip"><p>'+esc(rule)+'</p></div>'+
            '<h3>Oefenzinnen met uitspraak</h3>'+grid(addExamples.slice(0,4))+(addExamples.length>4?'<details open><summary><strong>Meer voorbeeldzinnen en uitspraak</strong></summary>'+grid(addExamples.slice(4))+'</details>':'')+
            '<p class="small">'+(['de','fr','es','pt','sv'].includes(lesson.language)?'De uitspraakindicatie is automatisch afgeleid uit spellingregels. Uitzonderingen, klemtoon en verbindingsklanken kunnen afwijken.':'De uitspraak is een benadering in Nederlandse klanken.')+' Let bij de voorbeelden op de betekenis, vorm en woordvolgorde.</p>';
        // Controleer elke les direct: bij een inhoudelijke fout nooit ongemerkt
        // terugvallen op de oude quiz.
        try { E.adapt(lesson); } catch (error) { throw new Error(lesson.id + ": " + error.message + " " + JSON.stringify(exam.find(q=>error.message.includes("("+q.id+")")))); }
    }
    for (const l of root.lessons) {
        if(l.id==="it-001"||!l.id||l.id==="it-final-exam")continue;
        if(!plans[l.id])throw new Error("Lesplan ontbreekt: "+l.id);
        build(l,plans[l.id]);
    }
    Object.assign(E,{vocabVariants,translateFromPlan:translate,buildFromPlan:build});
})(window);
