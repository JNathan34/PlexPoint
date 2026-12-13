import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { newsletterAudienceResponse } from '../shared/portal/newsletter-audience.js';
import { unsubscribeResponse } from '../shared/portal/newsletter.js';
import { digest, ADMIN_EMAIL } from '../shared/portal/auth.js';

const host='https://plexpoint.uk', root='/api/newsletter/', now=1750000000000;
const key='f'.repeat(64), secret='a'.repeat(64), session='b'.repeat(64), other='c'.repeat(64);
const email='customer@example.test';
async function setup() {
  const db=new DatabaseSync(':memory:');
  for(const m of ['0001_portal','0003_auth','0004_plex_sign_in','0011_newsletter_subscriptions','0012_newsletter_consent']) {
    db.exec(readFileSync(new URL('../migrations/'+m+'.sql',import.meta.url),'utf8'));
  }
  db.prepare('INSERT INTO users(id,email,display_name) VALUES (?,?,?)').run('u',email,'Customer');
  db.prepare('INSERT INTO users(id,email,display_name) VALUES (?,?,?)').run('v','other@example.test','Other customer');
  const q=db.prepare('INSERT INTO auth_sessions VALUES (?,?,?,?)');
  q.run(await digest(session),'u',now-1000,now+100000);
  q.run(await digest(other),'v',now-1000,now+100000);
  function prepared(sql,bind=[]) {
    return {
      bind:(...args)=>prepared(sql,args),
      first:async()=>db.prepare(sql).get(...bind),
      all:async()=>({results:db.prepare(sql).all(...bind)}),
      run:async()=>preparedSync(sql,bind),
      sync:()=>preparedSync(sql,bind),
    };
  }
  function preparedSync(sql,bind) {
    if (/^\s*SELECT/i.test(sql)) return {results:db.prepare(sql).all(...bind)};
    const result=db.prepare(sql).run(...bind); return {meta:{changes:result.changes}};
  }
  const env={
    PORTAL_DB:{
      prepare:prepared,
      batch:async(stmts)=>{db.exec('BEGIN');try{const out=stmts.map(s=>s.sync());db.exec('COMMIT');return out;}catch(e){db.exec('ROLLBACK');throw e;}},
    },
    NEWSLETTER_TOKEN_KEY:key,NEWSLETTER_AUDIENCE_TOKEN:secret,
  };
  function call(action,{method='GET',cookie=session,query='',body,auth,origin,when=now}={}){
    const headers=new Headers();
    if(cookie) headers.set('Cookie','__Host-plexpoint_session='+cookie);
    if(auth) headers.set('Authorization','Bearer '+auth);
    if(origin) headers.set('Origin',origin);
    if(body){
      headers.set('X-PlexPoint-Request','1');headers.set('Content-Type','application/json');
    }
    return newsletterAudienceResponse(new Request(host+root+action+query,{method,headers,body:body?JSON.stringify(body):undefined}),env,action,when);
  }
  return {env,db,call};
}
const optin={method:'POST',origin:host,body:{action:'subscribe',consent:true}};
test('staged off, no default enrolment, no arbitrary email and no portal audience access',async()=>{
  const {env,db,call}=await setup();
  assert.equal((await call('preferences',{cookie:null})).status,401);
  assert.deepEqual(await (await call('preferences')).json(),{status:'off',canSubscribe:false});
  assert.equal((await call('preferences',optin)).status,503);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM newsletter_consent').get().n,0);
  assert.equal((await call('audience')).status,401);
  assert.equal((await call('audience',{auth:'d'.repeat(64)})).status,401);
  assert.deepEqual(await (await call('audience',{auth:secret,query:'?kind=verification'})).json(),{recipients:[],next:null});
  assert.equal((await call('summary')).status,403);
  env.NEWSLETTER_SIGNUP_ENABLED='true';
  assert.equal((await call('preferences',{...optin,origin:'https://not-plexpoint.example'})).status,403);
  assert.equal((await call('preferences',{...optin,body:{action:'subscribe',consent:true,email:'victim@example.test'}})).status,400);
  assert.equal((await call('preferences',{...optin,body:{action:'subscribe',consent:false}})).status,400);
});
test('real confirmation, no scanner state changes, secret scoped list, suppressed after unsubscribe, no replay',async()=>{
  const {env,db,call}=await setup();env.NEWSLETTER_SIGNUP_ENABLED='true';
  assert.deepEqual(await (await call('preferences',optin)).json(),{status:'pending',canSubscribe:true});
  assert.deepEqual(await (await call('audience',{auth:secret})).json(),{recipients:[],next:null});
  const verify=await (await call('audience',{auth:secret,query:'?kind=verification'})).json();
  assert.equal(verify.recipients.length,1);
  const item=verify.recipients[0];assert.equal(item.email,email);
  assert.deepEqual(Object.keys(item).sort(),['confirmationUrl','email','expiresAt','id']);
  const url=new URL(item.confirmationUrl);
  assert.equal((await call('confirm',{query:url.search,cookie:null})).status,200);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM newsletter_subscriptions').get().n,0);
  assert.equal((await call('confirm',{method:'POST',query:url.search,origin:'https://untrusted.example'})).status,400);
  assert.equal((await call('confirm',{method:'POST',query:url.search,origin:host,cookie:null})).status,200);
  assert.equal((await (await call('preferences')).json()).status,'subscribed');
  assert.deepEqual(await (await call('audience',{auth:secret,query:'?kind=verification'})).json(),{recipients:[],next:null});
  const weekly=await (await call('audience',{auth:secret})).json();
  assert.equal(weekly.recipients.length,1);
  assert.deepEqual(Object.keys(weekly.recipients[0]).sort(),['email','id','unsubscribeUrl']);
  const link=weekly.recipients[0].unsubscribeUrl;
  const changed=await unsubscribeResponse(new Request(link,{method:'POST',body:new URLSearchParams({'List-Unsubscribe':'One-Click'})}),env);
  assert.equal(changed.status,200);
  assert.deepEqual(await (await call('audience',{auth:secret,query:'?id='+item.id})).json(),{recipients:[],next:null});
  assert.equal((await call('confirm',{method:'POST',query:url.search,origin:host,cookie:null})).status,400);
  assert.equal((await (await call('preferences')).json()).status,'off');
});
test('pending cancellation and address change block queued confirmation before transfer',async()=>{
  const {env,db,call}=await setup();env.NEWSLETTER_SIGNUP_ENABLED='true';
  await call('preferences',optin);
  let v=(await (await call('audience',{auth:secret,query:'?kind=verification'})).json()).recipients[0];
  await call('preferences',{...optin,body:{action:'unsubscribe'}});
  assert.equal((await call('confirm',{method:'POST',query:new URL(v.confirmationUrl).search,origin:host})).status,400);
  await call('preferences',optin);
  v=(await (await call('audience',{auth:secret,query:'?kind=verification'})).json()).recipients[0];
  db.prepare('UPDATE users SET email=? WHERE id=?').run('replacement@example.test','u');
  assert.deepEqual(await (await call('audience',{auth:secret,query:'?kind=verification&id='+v.id})).json(),{recipients:[],next:null});
  assert.equal((await call('confirm',{method:'POST',query:new URL(v.confirmationUrl).search,origin:host})).status,400);
});

test('closed opt-in pilot cannot enrol or export anyone except the owner',async()=>{
 const {env,db,call}=await setup();
 env.NEWSLETTER_SIGNUP_ENABLED='true';
 assert.equal((await call('preferences',{...optin,cookie:other})).status,200);
 const ordinary=(await (await call('audience',{auth:secret,query:'?kind=verification'})).json()).recipients[0];
 const ordinaryLink=new URL(ordinary.confirmationUrl);
 delete env.NEWSLETTER_SIGNUP_ENABLED; env.NEWSLETTER_PILOT_ENABLED='true';
 assert.equal((await call('confirm',{method:'POST',query:ordinaryLink.search,origin:host,cookie:null})).status,400);
 assert.equal((await call('preferences',{...optin,cookie:other})).status,503);
 db.prepare('UPDATE users SET email=? WHERE id=?').run(ADMIN_EMAIL,'u');
 assert.deepEqual(await (await call('preferences',optin)).json(),{status:'pending',canSubscribe:true});
 const pending=(await (await call('audience',{auth:secret,query:'?kind=verification'})).json()).recipients;
 assert.deepEqual(pending.map(row=>row.email),[ADMIN_EMAIL]);
 const u=new URL(pending[0].confirmationUrl);
 const h=await call('confirm',{query:u.search,cookie:null}); assert.equal(h.status,200);
 assert.deepEqual((await (await call('audience',{auth:secret})).json()).recipients,[]);
 assert.equal((await call('confirm',{method:'POST',query:u.search,origin:host,cookie:null})).status,200);
 const pilot=(await (await call('audience',{auth:secret})).json()).recipients;
 assert.deepEqual(pilot.map(row=>row.email),[ADMIN_EMAIL]);
 assert.equal((await unsubscribeResponse(new Request(pilot[0].unsubscribeUrl),env)).status,200);
 assert.equal((await (await call('audience',{auth:secret})).json()).recipients.length,1);
 assert.equal((await unsubscribeResponse(new Request(pilot[0].unsubscribeUrl,{method:'POST',body:new URLSearchParams({'List-Unsubscribe':'One-Click'})}),env)).status,200);
 assert.deepEqual((await (await call('audience',{auth:secret})).json()).recipients,[]);
 assert.deepEqual(await (await call('preferences')).json(),{status:'off',canSubscribe:true});
 assert.equal((await (await call('summary')).json()).enrollmentOpen,false);
});
