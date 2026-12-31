// Checks every power and event through the real page. Exits non-zero on the first broken rule.
const {chromium}=require('playwright'),assert=require('assert');(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}}),errs=[];p.on('pageerror',e=>errs.push(e.message));
const start=async()=>{await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(150);await p.click('#start');await p.click('#mute');
  await p.evaluate(()=>{td.S.sim=1e9;td.S.energy=0;window.put=(k,who,d)=>{const n=td.S.foes.length;td.spawn(k,who);td.S.foes.slice(n).forEach(e=>e.d=d)}})};
const box=async()=>(await p.locator('#board').boundingBox());
const shot=n=>process.env.SHOTS&&p.screenshot({path:`${process.env.SHOTS}/${n}.png`});

// Beam: press the relic, drag to aim, towers stay silent, cooldown matches the time held.
await start();await p.evaluate(()=>{td.S.gold=999;td.build(10,'bolt');put('tank','target',1900)});
let r=await box();await p.mouse.move(r.x+r.width*.929,r.y+r.height*.21);await p.mouse.down();
const at=await p.evaluate(()=>[td.S.foes[0].x,td.S.foes[0].y-14]);await p.mouse.move(r.x+at[0]/960*r.width,r.y+at[1]/560*r.height,{steps:4});await p.waitForTimeout(900);await shot('beam');
let s=await p.evaluate(()=>({hp:td.S.foes[0]&&td.S.foes[0].hp/td.S.foes[0].max,on:!!td.beam,aim:td.beam?.aim}));assert(s.on&&s.aim&&s.hp<.8,'beam hits what it aims at '+JSON.stringify(s));
await p.mouse.up();s=await p.evaluate(()=>[td.beam,td.S.beamAt-td.S.t,td.beamOn()]);assert(s[0]===null&&s[1]>15&&s[1]<80&&!s[2],'beam cools down '+s);

// Banhammer: click a monster on the board. Its owner is locked out, then returns as a boss.
await start();await p.evaluate(()=>{put('rush','constructor',900);put('swarm','constructor',700);put('rush','bystander',1500)});await p.click('#ban');
const f=await p.evaluate(()=>{const e=td.S.foes[0];return[e.x,e.y-18]});r=await box();await shot('arm');await p.mouse.click(r.x+f[0]/960*r.width,r.y+f[1]/560*r.height);
s=await p.evaluate(()=>{td.S.energy=100;return[td.S.foes.map(e=>e.who),td.command('rush','constructor'),td.ban('bystander')]});
assert.deepEqual(s[0],['bystander']);assert(/Banhammered/.test(s[1])&&!s[2],'ban locks out and cools down '+s);
s=await p.evaluate(()=>{for(let i=0;i<60*31;i++){td.S.energy=0;td.step(1/60)}const e=td.S.foes.find(e=>e.who==='constructor');return[e?.boss,e?.max]});assert(s[0]&&s[1]>=630,'banned chatter returns as a boss '+s);
s=await p.evaluate(()=>{const e=td.S.foes.find(e=>e.boss);e.d=2300;for(let i=0;i<400&&td.S.foes.includes(e);i++)td.step(1/60);return td.S.dmg.constructor});assert.strictEqual(s,4,'damage counts for awkward names');

// Overload: the tower goes, nearby monsters lose health, the pad is unusable for a while.
await start();s=await p.evaluate(()=>{td.S.gold=999;td.build(4,'cannon');td.upgrade(4);put('tank','near',1150);td.step(1/60);const e=td.S.foes[0],h=e.hp;const ok=td.boom(4);return[ok,(h-e.hp)/e.max,td.S.tw[4],td.build(4,'bolt'),(td.S.t+=46,td.build(4,'bolt'))]});
assert(s[0]&&Math.abs(s[1]-.4)<.02&&s[2]===null&&!s[3]&&s[4],'overload '+JSON.stringify(s));

// Events
const force=(k,who)=>p.evaluate(([k,who])=>{td.S.event={k,who}},[k,who]);
await start();await force('traitor','judas');s=await p.evaluate(()=>{put('rush','loyal',2000);td.S.energy=100;td.command('tank','judas');for(let i=0;i<200;i++){td.S.energy=0;td.step(1/60)}return[td.S.foes.length,td.S.allies.length,td.S.kills,td.S.event.out]});await p.waitForTimeout(100);await shot('traitor');
assert(s[0]===0&&s[1]===1&&s[2]===1&&s[3],'traitor fights for you '+s);
await start();await force('bounty','villain');s=await p.evaluate(()=>{put('rush','villain',500);put('rush','other',500);return td.S.foes.map(e=>[e.max,e.gold])});await p.waitForTimeout(100);await shot('bounty');assert.deepEqual(s,[[84,15],[42,5]]);
await start();await force('blackout');await p.evaluate(()=>{put('tank','hidden',900);put('swarm','pack',1500);td.S.gold=200;td.build(4,'frost')});await p.waitForTimeout(200);await shot('blackout');
await start();s=await p.evaluate(()=>{const k=[];for(let w=1;w<=13;w++){td.S.seen={a:td.S.t};td.S.foes=[];td.S.hp=20;for(let i=0;i<45*60+1;i++){td.S.energy=0;td.step(1/60)}k.push(td.S.event?.k||'-')}return k});
assert(s.every((k,i)=>(k!=='-')===((i+2)%3===0)),'an event every third wave '+s);const ev=s.filter(k=>k!=='-');assert(ev.every((k,i)=>k!==ev[i-1]),'no repeats '+ev);
assert.deepEqual(errs,[]);console.log('powers and events ok',ev.join(' '));await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
