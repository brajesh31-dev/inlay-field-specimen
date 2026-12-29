export const initial={axis:"x",offset:7,left:{},right:{}};
const leaf=n=>n&&typeof n==="object"&&!Array.isArray(n)&&Object.keys(n).length===0;
const clone=n=>JSON.parse(JSON.stringify(n));
const count=n=>leaf(n)?1:count(n.left)+count(n.right);
function layout(n,id,x,y,w,h,out){
 if(leaf(n)){out.push({id,x,y,w,h});return true;}
 if(!n||typeof n!=="object"||Array.isArray(n)||Object.keys(n).length!==4||
  !["x","y"].includes(n.axis)||!Number.isInteger(n.offset))return false;
 const {axis,offset,left,right}=n,dim=axis==="x"?w:h;
 if(offset<=0||offset>=dim)return false;
 if(axis==="x"){
  return layout(left,id+"0",x,y,offset,h,out)&&layout(right,id+"1",x+offset,y,w-offset,h,out);
 }
 return layout(left,id+"0",x,y,w,offset,out)&&layout(right,id+"1",x,y+offset,w,h-offset,out);
}
export function regions(tree){
 const out=[];
 return layout(tree,"R",0,0,12,8,out)&&out.length<=16?out:null;
}
export function adjacent(a,b){
 const y=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
 const x=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x));
 if(a.x+a.w===b.x||b.x+b.w===a.x)return y;
 if(a.y+a.h===b.y||b.y+b.h===a.y)return x;
 return 0;
}
export function inspect(tree){
 const leaves=regions(tree);if(!leaves)return null;
 const pairs=[];
 for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++){
  const length=adjacent(leaves[i],leaves[j]);
  if(length)pairs.push({a:leaves[i].id,b:leaves[j].id,length});
 }
 return {leaves,pairs,area:leaves.reduce((n,r)=>n+r.w*r.h,0)};
}
function replace(n,path,value){
 if(!path.length)return value;
 const key=path[0]==="0"?"left":"right";
 return {...n,[key]:replace(n[key],path.slice(1),value)};
}
export function split(tree,id,axis,offset){
 const leaves=regions(tree),r=leaves?.find(v=>v.id===id);
 if(!r||leaves.length>=16||!["x","y"].includes(axis)||!Number.isInteger(offset)||
  offset<=0||offset>=(axis==="x"?r.w:r.h))return tree;
 return replace(tree,id.slice(1),{axis,offset,left:{},right:{}});
}
export function merge(tree,id){
 const leaves=regions(tree);
 if(!leaves||!leaves.some(v=>v.id===id)||id==="R")return tree;
 const parent=id.slice(0,-1);
 if(!leaves.some(v=>v.id===parent+"0")||!leaves.some(v=>v.id===parent+"1"))return tree;
 return replace(tree,parent.slice(1),{});
}
export function commit(applied,draft,history){
 if(!regions(draft)||JSON.stringify(applied)===JSON.stringify(draft))return {applied,history};
 return {applied:clone(draft),history:[...history,clone(applied)].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:clone(history.at(-1)),history:history.slice(0,-1)};
}
