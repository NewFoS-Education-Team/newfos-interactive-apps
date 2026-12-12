const {chromium}=require('playwright');
const {AxeBuilder}=require('@axe-core/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=path.join(root,'qa-output');
fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp'};
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+path.sep)){res.writeHead(403);return res.end()}fs.readFile(p,(e,b)=>{if(e){res.writeHead(404);return res.end()}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.end(b)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/avatar-project/';let browser;const report=[],issues=[];
try{browser=await chromium.launch({headless:true});for(const [label,viewport] of [['desktop',{width:1440,height:900}],['tablet',{width:768,height:1024}],['mobile',{width:390,height:844}]]){
const context=await browser.newContext({viewport});const page=await context.newPage();page.on('pageerror',e=>issues.push(label+' JS: '+e.message));page.on('response',r=>{if(r.status()>=400)issues.push(label+' HTTP '+r.status()+': '+r.url())});
for(const [file,selector] of [['index.html',null],['phoebe.html','[data-mode]'],['advanced.html','[data-mode]'],['rafa.html','[data-project]'],['gaia.html','[data-site]']]){
await page.goto(base+file);await page.locator('main').waitFor();const count=selector?await page.locator(selector).count():1;
for(let i=0;i<count;i++){const name=selector?await page.locator(selector).nth(i).getAttribute(selector.slice(1,-1)): 'entrance';try{
if(selector)await page.locator(selector).nth(i).click();
const broken=await page.locator('img').evaluateAll(imgs=>imgs.filter(x=>!x.complete||!x.naturalWidth).map(x=>x.src));assert.deepEqual(broken,[]);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'horizontal overflow');
await page.screenshot({path:path.join(out,label+'-'+name+'.png'),fullPage:true,animations:'disabled'});
const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
for(const v of axe.violations)issues.push(label+' '+name+' accessibility: '+v.id+' ('+v.nodes.map(n=>n.target.join(' ')).join('; ')+')');
if(selector){await page.locator('#hint').click();assert.equal(await page.locator('#hintText').isVisible(),true);await page.locator('#hint').click();
const ranges=page.locator('input[type=range]');for(let j=0;j<await ranges.count();j++){await ranges.nth(j).focus();await page.keyboard.press('Home');await page.keyboard.press('End')}
const radios=page.locator('input[type=radio]');for(let j=0;j<await radios.count();j++)await radios.nth(j).check();
const checks=page.locator('input[type=checkbox]');for(let j=0;j<await checks.count();j++)await checks.nth(j).uncheck();for(let j=0;j<await checks.count();j++)await checks.nth(j).check();
const selects=page.locator('main select');for(let j=0;j<await selects.count();j++){const s=selects.nth(j);await s.selectOption({index:0});await s.selectOption({index:1})}
if(name==='encode'){await page.locator('#bits').fill('101');await page.locator('#bits').fill('xyz');await page.locator('#bits').fill('10110')}
if(name==='gate'||name==='cache'){const buttons=page.locator('#controls button');for(let j=0;j<await buttons.count();j++)await buttons.nth(j).click()}
if(name==='memory')await page.locator('.chip-cells button').first().click();
await page.locator('#reset').click();assert.equal(await page.locator('#hintText').isVisible(),false);
const details=page.locator('main details').first();if(await details.getAttribute('open')===null)await details.locator('summary').first().click();assert.equal(await details.getAttribute('open'),'');await details.locator('summary').first().click();assert.equal(await details.getAttribute('open'),null);
}
report.push({viewport:label,experience:name,status:'interaction checks passed'});
}catch(e){issues.push(label+' '+name+': '+e.message);report.push({viewport:label,experience:name,status:'failed'})}}
}await context.close()}
}finally{if(browser)await browser.close();server.close();fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({report,issues},null,2));console.log(JSON.stringify({report,issues},null,2))}
if(issues.length)process.exitCode=1;
})().catch(e=>{console.error(e);server.close();process.exitCode=1});