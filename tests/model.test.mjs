import assert from "node:assert/strict";
import test from "node:test";
import {initial,regions,inspect,split,merge,commit,undo} from "../site/model.mjs";
function oracle(t){
 const r=inspect(t),grid=Array(96).fill(null);
 assert.equal(r.area,96);
 for(const v of r.leaves){
  assert.ok(v.w>0&&v.h>0&&v.x>=0&&v.y>=0&&v.x+v.w<=12&&v.y+v.h<=8);
  for(let y=v.y;y<v.y+v.h;y++)for(let x=v.x;x<v.x+v.w;x++){
   const i=y*12+x;assert.equal(grid[i],null);grid[i]=v.id;
  }
 }
 assert.ok(grid.every(Boolean));
 const pairs=new Map();
 for(let y=0;y<8;y++)for(let x=0;x<12;x++){
  const i=y*12+x;
  for(const j of [x<11?i+1:-1,y<7?i+12:-1]){
   if(j<0||grid[i]===grid[j])continue;
   const key=[grid[i],grid[j]].sort().join("|");pairs.set(key,(pairs.get(key)||0)+1);
  }
 }
 assert.deepEqual(r.pairs.map(p=>[[p.a,p.b].sort().join("|"),p.length]).sort(),[...pairs].sort());
}
test("all first splits and every second split from full field",()=>{
 let tested=0;
 for(const axis of ["x","y"])for(let k=1;k<(axis==="x"?12:8);k++){
  const a=split({},"R",axis,k);oracle(a);assert.deepEqual(merge(a,"R0"),{});
  for(const v of regions(a))for(const dir of ["x","y"])for(let j=1;j<(dir==="x"?v.w:v.h);j++){
   const b=split(a,v.id,dir,j);oracle(b);assert.deepEqual(merge(b,v.id+"0"),a);tested++;
  }
 }
 assert.ok(tested>300);
});
test("deterministic deeper variants and invalid",()=>{
 let t=initial;oracle(t);
 t=split(t,"R0","x",3);oracle(t);
 t=split(t,"R00","y",3);oracle(t);
 assert.equal(inspect(t).pairs.length,4);
 assert.equal(merge(t,"R01"),t);
 assert.deepEqual(merge(t,"R000"),split(initial,"R0","x",3));
 for(let k=0;k<30;k++){
  let a={};for(let j=0;j<20;j++){
   const leaves=regions(a),r=leaves[(k*3+j)%leaves.length],axis=j%2?"x":"y";
   const dim=axis==="x"?r.w:r.h;
   a=split(a,r.id,axis,Math.max(1,Math.floor(dim/2)));oracle(a);
  }
 }
 assert.equal(regions(null),null);assert.equal(regions({axis:"x",offset:0,left:{},right:{}}),null);
 assert.equal(split(initial,"R0","x",7),initial);
});
test("snapshot transactions",()=>{
 let applied=initial,history=[];
 const draft=split(applied,"R0","x",3);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,i%2?initial:draft,history));
 assert.equal(history.length,32);
});
