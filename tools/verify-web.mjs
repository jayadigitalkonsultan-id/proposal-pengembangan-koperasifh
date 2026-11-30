import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const {chromium}=await import('file:///C:/laragon/www/proposal-pengembangansistem-corexa/node_modules/playwright/index.mjs');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pathToFileURL(path.resolve('index.html')).href);await page.evaluate(()=>document.fonts.ready);
 const check=()=>page.evaluate(()=>({noOverflow:document.documentElement.scrollWidth<=innerWidth,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),brokenAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash),title:document.querySelector('h1').textContent,sections:document.querySelectorAll('.proposal-section').length}));
 const desktop=await check();await page.screenshot({path:'artifacts/web-desktop.png'});
 const files=await page.evaluate(()=>[...document.querySelectorAll('[src],link[href],a[href]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(v=>!v.startsWith('#')&&!v.startsWith('mailto:')));
 for(const file of files){assert(!/^(https?:|file:|\/)/.test(file));await fs.access(file);}
 await page.locator('a[href="#keunggulan-bunga"]').first().click();await page.waitForTimeout(700);assert.equal(new URL(page.url()).hash,'#keunggulan-bunga');
 await page.screenshot({path:'artifacts/web-keunggulan.png'});
 await page.goto(pathToFileURL(path.resolve('index.html')).href);await page.setViewportSize({width:390,height:844});
 const mobile=await check();await page.screenshot({path:'artifacts/web-mobile.png'});
 await page.locator('.menu-toggle').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');
 await page.locator('#main-nav a[href="#biaya"]').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
 await page.waitForTimeout(700);await page.screenshot({path:'artifacts/web-mobile-biaya.png'});
 await page.setViewportSize({width:768,height:1024});const tablet=await check();
 await page.setViewportSize({width:1024,height:768});const laptop=await check();
 await page.emulateMedia({media:'print'});assert.equal(await page.locator('.site-header').isVisible(),false);
 const result={desktop,mobile,tablet,laptop,mobileMenu:true,relativeLinks:true,consoleErrors:errors};
 await fs.writeFile('artifacts/web-verification.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
 for(const r of [desktop,mobile,tablet,laptop]){assert(r.noOverflow);assert(r.images);assert.equal(r.brokenAnchors.length,0);assert(r.title.includes('FHUP'));assert.equal(r.sections,13);}
 assert.equal(errors.length,0);
}finally{await browser.close();}
