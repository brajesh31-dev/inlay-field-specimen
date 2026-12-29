const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/inlay-field-specimen/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  await p.getByRole("link",{name:"Open composition bench ↗"}).click();
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#draft-graph rect"));
  const rects=id=>p.locator("#"+id+" rect").evaluateAll(els=>
   els.map(el=>["data-region","x","y","width","height"].map(k=>el.getAttribute(k))));
  const original=await rects("graph");
  assert.deepEqual(original,[["R0","0","0","210","240"],["R1","210","0","150","240"]]);
  assert.equal(await read("applied-receipt"),"2 regions · 96 area units · 1 adjacencies");
  await click("split");
  assert.deepEqual(await rects("draft-graph"),[["R00","0","0","90","240"],
   ["R01","90","0","120","240"],["R1","210","0","150","240"]]);
  assert.deepEqual(await rects("graph"),original);
  await p.locator("#axis").selectOption("y");await click("split");
  assert.equal(await read("draft-receipt"),"4 regions · 96 area units · 4 adjacencies");
  assert.deepEqual((await rects("draft-graph"))[0],["R000","0","0","90","90"]);
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),
   ["R000","0,0 / 3×3","9","R001:3, R01:3"]);
  await p.locator("#region").selectOption("R01");
  assert.ok(await p.locator("#merge").isDisabled());
  await p.locator("#region").selectOption("R000");await click("merge");
  assert.equal(await read("draft-receipt"),"3 regions · 96 area units · 2 adjacencies");
  await click("apply");assert.equal(await read("history"),"1");
  assert.equal((await rects("graph")).length,3);
  await click("undo");assert.deepEqual(await rects("graph"),original);
  await p.locator("#axis").focus();await p.keyboard.press("Home");
  assert.equal(await value("axis"),"x");
  await p.locator("#offset").fill("7");assert.ok(await p.locator("#split").isDisabled());
  await click("reset");assert.equal(await read("history"),"0");assert.deepEqual(await rects("graph"),original);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  for(const route of ["","work.html","notes.html"]){
    assert.equal((await p.goto(url+route)).status(),200);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
