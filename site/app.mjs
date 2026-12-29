import {initial,inspect,split,merge,commit,undo} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied=initial,draft=initial,history=[],selected="R0";
const ns="http://www.w3.org/2000/svg";
const text=(id,s)=>{$(id).textContent=s};
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
const tones=["#c35b3d","#e6bd6b","#536c6a","#172f47","#b0b799","#d88b78"];
function draw(id,r){
 const svg=$(id);svg.replaceChildren();
 r.leaves.forEach((v,i)=>{
  svg.append(node("rect",{x:v.x*30,y:v.y*30,width:v.w*30,height:v.h*30,
   fill:tones[i%tones.length],class:id==="draft-graph"&&v.id===selected?"chosen":"region",
   "data-region":v.id}));
  const t=node("text",{x:v.x*30+9,y:v.y*30+19,class:"region-label"});
  t.textContent=v.id;svg.append(t);
 });
}
const receipt=r=>r.leaves.length+" regions · "+r.area+" area units · "+r.pairs.length+" adjacencies";
function table(r){
 $("rows").replaceChildren();
 for(const v of r.leaves){
  const tr=document.createElement("tr");
  const neighbors=r.pairs.filter(p=>p.a===v.id||p.b===v.id)
   .map(p=>(p.a===v.id?p.b:p.a)+":"+p.length).join(", ")||"None";
  for(const val of [v.id,v.x+","+v.y+" / "+v.w+"×"+v.h,v.w*v.h,neighbors]){
   const td=document.createElement("td");td.textContent=val;tr.append(td);
  }
  $("rows").append(tr);
 }
}
function options(r){
 if(!r.leaves.some(v=>v.id===selected))selected=r.leaves[0].id;
 $("region").replaceChildren();
 for(const v of r.leaves){
  const o=document.createElement("option");o.value=v.id;o.textContent=v.id;$("region").append(o);
 }
 $("region").value=selected;
}
function controls(r){
 const v=r.leaves.find(v=>v.id===selected),axis=$("axis").value;
 const dim=axis==="x"?v.w:v.h,k=Number($("offset").value);
 $("offset").max=String(Math.max(1,dim-1));
 $("split").disabled=!Number.isInteger(k)||k<1||k>=dim||r.leaves.length>=16;
 $("merge").disabled=merge(draft,selected)===draft;
 text("selected",selected+" · "+v.w+"×"+v.h+" · area "+v.w*v.h);
}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);options(d);draw("graph",a);draw("draft-graph",d);
 table(d);controls(d);text("applied-receipt",receipt(a));text("draft-receipt",receipt(d));
 $("apply").disabled=JSON.stringify(applied)===JSON.stringify(draft);
 $("undo").disabled=!history.length;text("history",history.length);text("status",message);
}
$("region").addEventListener("change",()=>{selected=$("region").value;refresh("Region selected");});
$("axis").addEventListener("change",()=>controls(inspect(draft)));
$("offset").addEventListener("input",()=>controls(inspect(draft)));
$("split").addEventListener("click",()=>{
 const next=split(draft,selected,$("axis").value,Number($("offset").value));
 if(next!==draft){draft=next;selected+="0";}refresh("Draft split");
});
$("merge").addEventListener("click",()=>{
 const next=merge(draft,selected);
 if(next!==draft){draft=next;selected=selected.slice(0,-1);}refresh("Draft merged");
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=applied;refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=initial;draft=initial;history=[];selected="R0";$("axis").value="x";
 $("offset").value="3";refresh("Reset");
});
refresh("Ready");
