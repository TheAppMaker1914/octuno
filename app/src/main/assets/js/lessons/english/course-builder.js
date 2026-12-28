/* Compacte, handgeschreven Engelse lesplannen. Elke regel bevat Engels,
 * Nederlandse betekenis en een Nederlandse uitspraakbenadering; bij zinnen
 * kan vervolgens een gericht invulwoord en een bekende fout staan.
 */
(function(root){
    "use strict";
    const E=root.OctunoLessons, N=E.normalize;
    const alternatives=s=>s?s.split("~").map(x=>x.trim()).filter(Boolean):[];
    function contractions(text){
        const rules=[[/\bI am\b/gi,"I'm"],[/\byou are\b/gi,"you're"],[/\bwe are\b/gi,"we're"],[/\bthey are\b/gi,"they're"],[/\bhe is\b/gi,"he's"],[/\bshe is\b/gi,"she's"],[/\bit is\b/gi,"it's"],[/\bthat is\b/gi,"that's"],[/\bthere is\b/gi,"there's"],[/\bdo not\b/gi,"don't"],[/\bdoes not\b/gi,"doesn't"],[/\bdid not\b/gi,"didn't"],[/\bis not\b/gi,"isn't"],[/\bare not\b/gi,"aren't"],[/\bwas not\b/gi,"wasn't"],[/\bwere not\b/gi,"weren't"],[/\bcannot\b/gi,"can't"],[/\bcan not\b/gi,"can't"],[/\bwill not\b/gi,"won't"],[/\bshould not\b/gi,"shouldn't"],[/\bwould not\b/gi,"wouldn't"],[/\bcould not\b/gi,"couldn't"],[/\bmust not\b/gi,"mustn't"],[/\bhave not\b/gi,"haven't"],[/\bhas not\b/gi,"hasn't"],[/\bI would\b/gi,"I'd"],[/\bI will\b/gi,"I'll"],[/\bwe will\b/gi,"we'll"],[/\byou will\b/gi,"you'll"],[/\bthey will\b/gi,"they'll"],[/\bwhat is\b/gi,"what's"],[/\bwhere is\b/gi,"where's"],[/\bhow is\b/gi,"how's"],[/\bwho is\b/gi,"who's"]];
        const results=new Set([text]);
        for(const [re,repl]of rules)for(const item of [...results]){const next=item.replace(re,repl);if(next!==item)results.add(next);}
        return [...results].slice(1);
    }
    function parse(rows,sentences){
        return rows.trim().split(/\n+/).map(line=>{
            const [text,nl,pron,focus="",alt="",nlAlt=""]=line.trim().split("|").map(s=>s.trim());
            if(!text||!nl||!pron)throw Error("Onvolledige Engelse lesregel: "+line);
            let row={text,nl,pron,alt:[...new Set([...alternatives(alt),...contractions(text)])],nlAlt:alternatives(nlAlt)};
            if(sentences&&focus){const [target,wrong,...other]=focus.split(">");if(!target||!wrong)throw Error("Ongeldige Engelse invulregel: "+line);const aux=/^(am|is|are|was|were|do|does|did|have|has|had|can|could|will|would|must|should)$/i;
                const type=aux.test(target)||aux.test(wrong)||N(target).startsWith(N(wrong))||N(wrong).startsWith(N(target))?"conjugation":"fill";
                row={...row,target,wrong,type,typoReject:other,accepted:contractions(target).filter(s=>!s.includes(" "))};}
            return row;
        });
    }
    function lesson(river,number,title,topic,rule,tip,vocabulary,sentences){
        const id=river==="basic"?`en-${String(number).padStart(3,"0")}`:`en-${river}-${String(number).padStart(2,"0")}`;
        const words=parse(vocabulary,false),examples=parse(sentences,true),focus=examples.filter(r=>r.target);
        if(words.length<12||examples.length<12||focus.length<5)throw Error(id+": onvoldoende stof ("+words.length+", "+examples.length+", "+focus.length+")");
        const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
        const item={id,order:number,category:river,language:"en",languageName:"Engels",title,topic,
            content:`<h3>${esc(title)}</h3><p>${esc(rule)}</p><h3>In de praktijk</h3><p>${esc(tip)}</p>`};
        E.buildFromPlan(item,{words,examples,focus,rule},{words:[],examples:[],focus:[]});
        root.OctunoEnglishLessons.push(item);
    }
    root.OctunoEnglishLesson=(river)=> (...args)=>lesson(river,...args);
})(window);
