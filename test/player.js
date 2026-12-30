const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:1280,height:720}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));const tone=fs.readFileSync('tone.mp3');let dead=/boomradio/;let noCors=/virgin|smooth|SmoothUK/i;
await p.route(/^https:/,async r=>{const u=r.request().url(),o={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-expose-headers':'*'};
 if(r.request().method()==='OPTIONS')return r.fulfill({status:200,headers:o});
 if(/json\/servers/.test(u))return r.fulfill({headers:o,json:[{name:'de1.api.radio-browser.info'}]});
 if(/stations\/search/.test(u))return r.fulfill({headers:o,json:/zzz/.test(u)?[]:[{name:'<img src=x onerror=alert(1)> Test FM',url_resolved:'https://x.test/a',codec:'MP3',bitrate:128,tags:'jazz,soul',hls:0},{name:'bad',url_resolved:'javascript:alert(1)',codec:'MP3'}]});
 if(dead.test(u))return r.fulfill({status:404});
 if(r.request().headers()['icy-metadata']){const m=Buffer.alloc(64);m.write("StreamTitle='Elbow - One Day Like This, It's a very long title';StreamUrl='';");return r.fulfill({headers:{...o,'icy-metaint':'8000'},body:Buffer.concat([tone.subarray(0,8000),Buffer.from([5]),Buffer.concat([m,Buffer.alloc(16)])])})}
 if(noCors.test(u))delete o['access-control-allow-origin'];
 return r.fulfill({headers:{...o,'content-type':'audio/mpeg'},body:tone})});
await p.goto('file://'+require('path').resolve(__dirname,'../y2k-digital-radio.html'));
const st=()=>p.evaluate(()=>['tick','artist','lamp','status','fx'].map(i=>document.getElementById(i).textContent).join(' | '));
const pick=async n=>{await p.locator('#rows .go',{hasText:n}).first().click();await p.waitForTimeout(1800);console.log(n,'=>',await st())};
console.log(await st());await p.screenshot({path:'out/s0.png'});
await p.keyboard.press('x');await p.waitForTimeout(1500);console.log('GOLD',await st());await p.keyboard.press('b');await p.waitForTimeout(200);console.log('next',await st());await p.screenshot({path:'out/gold.png'});await p.click('[data-tab=all]');await pick('Radio X');await p.screenshot({path:'out/s1.png'});
console.log('spectrum',await p.evaluate(()=>{ana.getByteFrequencyData(fd);return Math.max(...fd)}));
await pick('Virgin');await pick('Smooth');await pick('Boom Radio');await p.screenshot({path:'out/s2.png'});
for(let i=0;i<8;i++)await p.keyboard.press('b');await p.waitForTimeout(1500);console.log('rapid next',await st());
await p.keyboard.press('f');await p.selectOption('#preset','Bass');
await p.click('[data-tab=fav]');console.log('fav',await st());
await p.click('[data-tab=find]');await p.waitForTimeout(500);console.log('find',await st(),await p.locator('#rows').innerText());await p.fill('#q','zzz');await p.click('#qgo');await p.waitForTimeout(400);console.log(await p.locator('#rows').innerText());
await p.click('[data-tab=all]');await p.click('#stop');console.log('stop',await st());
await pick('Classic FM');for(const k of ['walnut','lagoon','nightbus','pocket']){await p.selectOption('#skinsel',k);await p.waitForTimeout(300);await p.screenshot({path:'out/'+k+'.png'})}

await p.setInputFiles('#skinfile','bad.wsz');await p.waitForTimeout(300);console.log('bad:',await st());
await p.setInputFiles('#skinfile','test.wsz');await p.waitForTimeout(700);console.log('classic',await p.evaluate(()=>[document.body.className,$('skinsel').value,Classic.on]));await p.screenshot({path:'out/classic.png'});
const bt=n=>p.locator('#cl button[aria-label="'+n+'"]');await bt('Stop').click();console.log(await st());await bt('Play',).first().click();await p.waitForTimeout(1500);console.log(await st());await bt('Next station').click();await p.waitForTimeout(1500);console.log(await st());
await p.locator('#cl input[aria-label=Volume]').fill('30');await p.locator('#cl input[aria-label="60 Hz"]').fill('-9');await bt('Keep this station in my list').click();console.log('vol/eq',await p.evaluate(()=>[vol,eq.g[0],favs.length]));await p.screenshot({path:'out/classic2.png'});
await p.reload();await p.waitForTimeout(500);console.log('reload',await st(),await p.evaluate(()=>[document.body.dataset.skin,favs.length,eq.on]));
await p.setViewportSize({width:700,height:900});await p.screenshot({path:'out/narrow.png',fullPage:true});await p.setViewportSize({width:1280,height:720});await p.click('#skindel');await p.waitForTimeout(300);console.log('removed',await p.evaluate(()=>[mine.length,$('skinsel').value,Classic.on]));console.log('errors',errs);await b.close()})()
