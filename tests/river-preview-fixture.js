/* Kleine structurele DOM/SVG-testfixture voor riviernavigatie. De SVG-paden
 * worden numeriek benaderd; dit is geen visuele browser of CSS-renderer. */
function pathSamples(d){
    const tokens=d.match(/[MCLV]|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)||[];
    let p={x:0,y:0},i=0,length=0; const points=[];
    const number=()=>Number(tokens[i++]);
    const add=(x,y)=>{length+=Math.hypot(x-p.x,y-p.y);p={x,y};points.push({...p,length});};
    while(i<tokens.length){
        const cmd=tokens[i++];
        if(cmd==="M"){p={x:number(),y:number()};points.push({...p,length});}
        else if(cmd==="L")add(number(),number());
        else if(cmd==="V")add(p.x,number());
        else if(cmd==="C"){
            const a=p,b={x:number(),y:number()},c={x:number(),y:number()},e={x:number(),y:number()};
            for(let j=1;j<=80;j++){
                const t=j/80,u=1-t;
                add(u**3*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t**3*e.x,u**3*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t**3*e.y);
            }
        } else throw Error("Niet-ondersteund testpad: "+cmd);
    }
    return {points,length};
}
class Node{
    constructor(tag){
        this.tagName=tag.toLowerCase();this.children=[];this.parentNode=null;this.attributes={};this.dataset={};this.style={};this.listeners={};this.id="";this.className="";this.hidden=false;this.disabled=false;
        this.classList={contains:c=>this.className.split(/\s+/).includes(c),add:(...cs)=>{this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...cs])].join(" ");},remove:(...cs)=>{this.className=this.className.split(/\s+/).filter(c=>!cs.includes(c)).join(" ");},toggle:(c,on=!this.classList.contains(c))=>{on?this.classList.add(c):this.classList.remove(c);return on;}};
    }
    append(...nodes){for(const node of nodes){if(node instanceof Node){if(node.tagName==="#fragment"){this.append(...node.children.slice());continue;}node.remove();node.parentNode=this;}this.children.push(node);}}
    appendChild(n){this.append(n);return n;}
    remove(){if(this.parentNode){const siblings=this.parentNode.children;siblings.splice(siblings.indexOf(this),1);this.parentNode=null;}}
    before(...nodes){for(const node of nodes)this.parentNode.insertBefore(node,this);}
    after(node){const parent=this.parentNode;parent.insertBefore(node,parent.children[parent.children.indexOf(this)+1]||null);}
    insertBefore(node,ref){node.remove();const i=ref?this.children.indexOf(ref):this.children.length;if(i<0)throw Error("Ongeldige referentie");this.children.splice(i,0,node);node.parentNode=this;return node;}
    replaceWith(node){this.before(node);this.remove();}
    replaceChildren(...nodes){for(const n of this.children.slice())if(n instanceof Node)n.remove();this.children=[];this.append(...nodes);}
    get textContent(){return this.children.map(n=>n instanceof Node?n.textContent:String(n)).join("");}
    set textContent(s){this.replaceChildren(String(s));}
    set innerHTML(html){
        this.replaceChildren();const stack=[this];
        for(const token of html.match(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g)||[]){
            if(token.startsWith("<!--"))continue;
            if(token.startsWith("</")){stack.pop();continue;}
            if(token.startsWith("<")){
                const tag=token.match(/^<([\w-]+)/)?.[1];if(!tag)continue;
                const n=new Node(tag);
                for(const m of token.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g))n.setAttribute(m[1],m[2]);
                stack.at(-1).append(n);
                if(!token.endsWith("/>")&&!/^(img|br|input|hr|meta|link)$/i.test(tag))stack.push(n);
            } else if(token.trim())stack.at(-1).append(token);
        }
    }
    setAttribute(k,v){this.attributes[k]=String(v);if(k==="id")this.id=String(v);if(k==="class")this.className=String(v);if(k==="d")this._path=null;}
    getAttribute(k){if(k==="id")return this.id||null;if(k==="class")return this.className||null;return this.attributes[k]??null;}
    cloneNode(){const n=new Node(this.tagName);for(const [k,v]of Object.entries(this.attributes))n.setAttribute(k,v);return n;}
    get viewBox(){const [x,y,width,height]=(this.getAttribute("viewBox")||"0 0 0 0").split(/\s+/).map(Number);return {baseVal:{x,y,width,height}};}
    getTotalLength(){this._path??=pathSamples(this.getAttribute("d"));return this._path.length;}
    getPointAtLength(distance){this.getTotalLength();const {points,length}=this._path;const d=Math.max(0,Math.min(distance,length));let hi=points.length-1,lo=0;while(lo<hi){const mid=(lo+hi)>>1;if(points[mid].length<d)lo=mid+1;else hi=mid;}const b=points[lo],a=points[Math.max(0,lo-1)],f=b.length===a.length?0:(d-a.length)/(b.length-a.length);return{x:a.x+f*(b.x-a.x),y:a.y+f*(b.y-a.y)};}
    matches(s){if(s==="button:not(:disabled)")return this.tagName==="button"&&!this.disabled;if(s[0]==="#")return this.id===s.slice(1);if(s[0]===".")return this.classList.contains(s.slice(1));const attr=s.match(/^(\w+)\[([^=]+)="([^"]*)"\]$/);return attr?this.tagName===attr[1]&&this.getAttribute(attr[2])===attr[3]:this.tagName===s;}
    querySelectorAll(selector){const paths=selector.split(",").map(x=>x.trim().split(/\s+/));const result=[];const walk=(n,parents)=>{if(!(n instanceof Node))return;for(const parts of paths){if(!n.matches(parts.at(-1)))continue;let i=parents.length-1,j=parts.length-2;while(j>=0&&i>=0){if(parents[i--].matches(parts[j]))j--;}if(j<0){result.push(n);break;}}for(const child of n.children)walk(child,[...parents,n]);};for(const child of this.children)walk(child,[this]);return result;}
    querySelector(s){return this.querySelectorAll(s)[0]||null;}
    addEventListener(k,fn){(this.listeners[k]??=[]).push(fn);}
    click(){if(!this.disabled)for(const fn of this.listeners.click||[])fn({target:this,preventDefault(){},stopPropagation(){}});}
    focus(){} scrollIntoView(){this.scrolled=true;} getBoundingClientRect(){return {width:0};}
}
function createRiverDOM(){
    const root=new Node("html"),head=new Node("head"),body=new Node("body"),course=new Node("section"),list=new Node("div");
    course.id="course";list.id="lessonList";root.append(head,body);body.append(course);course.append(list);
    const events={};
    const document={head,body,readyState:"loading",createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t),createDocumentFragment:()=>new Node("#fragment"),getElementById:id=>root.querySelector("#"+id),querySelectorAll:s=>root.querySelectorAll(s),querySelector:s=>root.querySelector(s),addEventListener:(k,fn)=>(events[k]??=[]).push(fn)};
    return {document,start:()=>{document.readyState="complete";for(const fn of events.DOMContentLoaded||[])fn();}};
}
module.exports={createRiverDOM};
