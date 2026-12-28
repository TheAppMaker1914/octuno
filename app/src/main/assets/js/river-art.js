/* Landelijke vormgeving van de rivieren. Neutrale water-, steen-, brug- en
 * havenafbeeldingen blijven gedeeld; de Engelse wereld heeft eigen landkunst.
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
    function get(language,id){
        if(language!=="en"||!Object.prototype.hasOwnProperty.call(themes,id))return null;
        const theme=themes[id], directory=base+id+"/";
        return {...theme,id,directory,ground:directory+"ground.png",previewPath:directory+theme.preview+".png"};
    }
    // Ook vergrendelde Engelse rivieren blijven als kijkkaart beschikbaar.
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
