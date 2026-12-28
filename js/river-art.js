/* Landelijke vormgeving van de rivieren. Neutrale water-, steen-, brug- en
 * havenafbeeldingen blijven gedeeld; alle vormgegeven taalwerelden hebben eigen landkunst.
 * Het landschap heeft geen invloed op vragen, scores of ontgrendeling. */
(function(root){
    "use strict";
    const base="assets/worlds/english/rivers/";
    const themes={
        basic:{region:"Wales",color:"#8db567",preview:"hills",sprites:["hills","sheep","farmhouse","castle","fields","oak","cottages","bridge","daffodils"],landmarks:["hills","sheep","farmhouse","fields","castle","cottages","oak","bridge"],details:["daffodils","sheep","oak"]},
        holiday:{region:"Schotse Highlands",color:"#829762",preview:"mountain",sprites:["mountain","loch","cottage","castle","camping","inn","pines","highland-cow","cairn"],landmarks:["mountain","loch","cottage","castle","camping","inn","pines","highland-cow"],details:["cairn","pines","highland-cow"]},
        work:{region:"Engelse steden",color:"#b7b1a3",preview:"terraces",sprites:["terraces","station","office","factory","shop","bus","viaduct","town-hall","phone-box"],landmarks:["terraces","station","office","factory","shop","town-hall","viaduct","bus"],details:["phone-box","bus","shop"]},
        leisure:{region:"Engelse dorpen",color:"#94b86d",preview:"cottages",sprites:["cottages","pub","cricket","church","tearoom","thatched-cottage","village-green","football","allotment"],landmarks:["cottages","pub","cricket","church","tearoom","thatched-cottage","village-green","football","allotment"],details:["village-green","allotment","thatched-cottage"]}
    };
    // Iedere nieuwe rivier heeft een eigen grondtegel en vier afzonderlijke
    // herkenningspunten; neutrale water- en brugassets blijven gedeeld.
    const newArt={
        de:{folder:"german",rivers:[
            ["Beiers landschap","#87a65d",["hills","farmhouse","castle","maypole"]],
            ["Duits binnenland","#9caf66",["mountains","village","castle","vineyard"]],
            ["Duitse steden","#b7aba0",["town-hall","station","tram","houses"]],
            ["Duitse wintersport","#d8e9f1",["ski-slope","chalet","firs","snowman"]]
        ]},
        fr:{folder:"french",rivers:[
            ["Franse wijngaarden","#a4b96c",["vineyard","estate","village","grapes"]],
            ["Franse kust","#e3d2a4",["bay","beach","lighthouse","boats"]],
            ["Parijs","#b4a9a0",["eiffel-tower","boulevard","metro","arc"]],
            ["Franse Alpen","#d5e7ee",["peaks","chalet","cable-car","firs"]]
        ]},
        es:{folder:"spanish",rivers:[
            ["Spaans binnenland","#c7a86a",["hills","windmills","village","olive-grove"]],
            ["Spaanse kust","#ead3a0",["beach","coastal-village","lighthouse","umbrellas"]],
            ["Barcelona","#c4ac96",["cathedral","modernist-house","mosaic-park","tram"]],
            ["Spaanse eilanden","#a7a667",["volcano","cove","palms","village"]]
        ]},
        pt:{folder:"portuguese",rivers:[
            ["Portugees binnenland","#b5b16b",["vineyards","cork-oaks","village","castle"]],
            ["Portugese kust","#e5c28c",["cliffs","beach","lighthouse","harbor"]],
            ["Portugese steden","#bab7ac",["tram","townhouses","station","tiles"]],
            ["Portugese watersport","#c9d5af",["surfing","surf-school","windsurf","paddleboard"]]
        ]},
        sv:{folder:"swedish",rivers:[
            ["Zweeds binnenland","#a0b875",["farmhouse","birches","countryside","windmill"]],
            ["Zweedse bossen en meren","#709960",["forest","lake","cabin","canoe"]],
            ["Stockholm","#b5b1aa",["old-town","city-hall","ferry","office"]],
            ["Zweedse wintersport","#d6e8f1",["ski-slope","cabin","snowy-forest","cross-country"]]
        ]}
    };
    const types=["basic","holiday","work","leisure"];
    function get(language,id){
        const index=types.indexOf(id);
        if(index<0)return null;
        let theme,world;
        if(language==="en"){
            theme=themes[id];world=base;
        }else if(Object.prototype.hasOwnProperty.call(newArt,language)){
            const {folder,rivers}=newArt[language];
            const [region,color,sprites]=rivers[index];
            theme={region,color,sprites,preview:sprites[0],landmarks:sprites,details:[sprites[2],sprites[3],sprites[1]]};
            world="assets/worlds/"+folder+"/rivers/";
        }else return null;
        const directory=world+id+"/";
        return {...theme,id,directory,ground:directory+"ground-tile.png",previewPath:directory+theme.preview+".png",
            swimmer:world+"octuno-swim.png",
            // In de vijf nieuwe werelden bestaat iedere eigen eindstad uit
            // twee oeverclusters met een volkomen transparant stadskanaal.
            // De Engelse eindstad heeft haar oorspronkelijke ingebakken water.
            openCanal:language!=="en",
            finalCity:language==="en"?world+"final-city.png":directory+"final-city.png"};
    }
    // Ook lege of vergrendelde vormgegeven rivieren blijven als kijkkaart beschikbaar.
    // Een voorvertoning is nadrukkelijk geen ontgrendelde cursus.
    function access(language,river,unlocked){
        if(!river)return "locked";
        if(unlocked&&river.route.length>0)return "play";
        if(get(language,river.id))return "preview";
        return "locked";
    }
    function layout(theme,{width,height,samples,obstacles=[],lessonPoints=[]}){
        const placed=[], occupied=obstacles.slice();
        for(const p of lessonPoints)occupied.push({x:p.x-74,y:p.y-42,w:148,h:132});
        const valid=(x,y,w,h)=>{
            if(x<4||y<5||x+w>width-4||y+h>height-5)return false;
            if(occupied.some(o=>x<o.x+o.w+6&&x+w+6>o.x&&y<o.y+o.h+6&&y+h+6>o.y))return false;
            // Houd water én stenen langs de oever vrij. Gebruik de volledige
            // rechthoek van een sprite, niet enkel zijn middelpunt.
            return !samples.some(p=>{
                const dx=Math.max(x-p.x,0,p.x-x-w),dy=Math.max(y-p.y,0,p.y-y-h);
                return dx*dx+dy*dy<67*67;
            });
        };
        const place=(name,desiredY,size,side,detail)=>{
            for(const dy of [0,-16,16,-32,32,-48,48,-64,64]){
                for(const s of [size,Math.round(size*.84)]){
                    const y=Math.round(desiredY+dy-s/2);
                    for(const dir of [side,-side])for(let i=0;i<=width-s-8;i+=5){
                        const x=dir>0?width-s-4-i:4+i;
                        if(!valid(x,y,s,s))continue;
                        const item={name,href:theme.directory+name+".png",x,y,w:s,h:s,detail};
                        occupied.push(item);placed.push(item);return;
                    }
                }
            }
        };
        // Grote, thematische herkenningspunten eerst; daarna kleine details.
        for(let y=height-80,i=0;y>45;y-=115,i++){
            place(theme.landmarks[i%theme.landmarks.length],y,i%3===0?94:83,i%2?1:-1,false);
        }
        for(let y=height-38,i=0;y>30;y-=88,i++){
            place(theme.details[i%theme.details.length],y,44,i%2?-1:1,true);
        }
        return placed;
    }
    root.OctunoRiverArt={get,access,layout,previewHeight:1540,swimmer:base+"octuno-swim.png",finalCity:base+"final-city.png"};
})(window);
