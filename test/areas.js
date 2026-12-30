const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:560}});p.on('pageerror',e=>console.log('ERR',e.message));
const IT=['','Lombardia','Milano','Roma','Forlì-Cesena','Friuli Venezia Giulia','Trentino-Alto Adige','Bolzano','Lazio','Torino','Cagliari','Valle d\'Aosta','Emilia-Romagna'],GB=['','England','Wales [Cymru GB-CYM]','Swansea [Abertawe GB-ATA]','Glasgow City','Kent','Northern Ireland','London, City of'];
let urls=[];await p.route(/^https:/,r=>{const u=new URL(r.request().url()),o={'access-control-allow-origin':'*'};urls.push(u.search);
 if(/servers/.test(u))return r.fulfill({headers:o,json:[{name:'de1.api.radio-browser.info'}]});
 if(/countries/.test(u))return r.fulfill({headers:o,json:[{iso_3166_1:'IT',stationcount:9},{iso_3166_1:'GB',stationcount:9},{iso_3166_1:'FR',stationcount:3},{iso_3166_1:'',stationcount:3}]});
 const c=u.searchParams.get('countrycode'),L=c==='IT'?IT:c==='GB'?GB:['Paris'];return r.fulfill({headers:o,json:L.map((s,i)=>({name:(i%3?'':'- ')+['Zeta','Ébano','105','Radio Àlfa','m2o'][i%5]+' '+s,url_resolved:'https://x.test/'+c+i,codec:'MP3',bitrate:128,tags:'pop',countrycode:c||'FR',state:s}))})});
await p.goto('file://'+require('path').resolve(__dirname,'../y2k-digital-radio.html'));await p.waitForTimeout(300);
const R=()=>p.evaluate(()=>[...document.querySelectorAll('#rows .n')].map(x=>x.textContent).join(' ; ')),reg=()=>p.evaluate(()=>[...$('region').options].map(o=>o.text).join(' ; '));
await p.click('[data-tab=find]');await p.waitForTimeout(400);console.log('GB',await reg());
await p.selectOption('#country','IT');await p.waitForTimeout(300);console.log('IT',await reg());await p.selectOption('#region','Lombardia');console.log(await R());await p.selectOption('#region','?');console.log('?',await R());await p.selectOption('#region','');console.log(await R());await p.click('#az');console.log('AZ',await R());await p.fill('#q','alfa');console.log('filter',await R());
await p.selectOption('#skinsel','pizza');await p.fill('#q','');await p.waitForTimeout(300);await p.screenshot({path:'out/area.png'});
await p.locator('#rows .fav').nth(2).click();await p.locator('#rows .fav').nth(5).click();await p.click('[data-tab=fav]');console.log('fav AZ',await R());await p.click('#az');console.log('fav',await R());await p.click('[data-tab=all]');await p.keyboard.press('a');console.log((await R()).slice(0,130));
await p.click('[data-tab=find]');await p.selectOption('#country','');await p.waitForTimeout(300);console.log('all',await R(),urls.at(-1));await p.reload();await p.waitForTimeout(300);await p.click('[data-tab=find]');await p.waitForTimeout(300);console.log('persist',await p.evaluate(()=>[area.c,az]));await b.close()})()
