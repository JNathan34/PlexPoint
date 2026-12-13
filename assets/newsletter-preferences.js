const base='/api/newsletter/preferences';
const status=document.getElementById('status'), error=document.getElementById('error'), form=document.getElementById('subscribe');
const consent=document.getElementById('consent'), optOut=document.getElementById('unsubscribe'), signIn=document.getElementById('sign-in');
let pending=false;

async function request(body) {
  const response=await fetch(base, {cache:'no-store',credentials:'same-origin',
    ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-PlexPoint-Request':'1'},body:JSON.stringify(body)}:{})});
  if (response.status===401) return {status:'sign-in'};
  if (!response.ok) throw new Error('Could not update your newsletter preference. Please reload and try again.');
  return response.json();
}

function show(state) {
  form.hidden=!(state.status==='off'&&state.canSubscribe);
  optOut.hidden=!['subscribed','pending'].includes(state.status);
  signIn.hidden=state.status!=='sign-in';
  optOut.textContent=state.status==='pending'?'Cancel confirmation request':'Unsubscribe';
  status.textContent={
    'sign-in':'Sign in to check your preferences.',
    subscribed:'You’re subscribed.',
    pending:'Check the email address on your account for a confirmation link. You won’t be subscribed until you confirm.',
    off:state.canSubscribe?'You aren’t subscribed.':'You aren’t subscribed. Sign-ups aren’t open yet.',
  }[state.status]||'Newsletter preferences are unavailable right now.';
}

async function update(body) {
  if(pending)return;
  pending=true;
  error.hidden=true;
  const submit=form.querySelector('button[type=submit]');
  for(const button of [submit,optOut])button.disabled=true;
  try { show(await request(body)); if(body)consent.checked=false; }
  catch(e){error.textContent=e.message;error.hidden=false;if(!body)status.textContent='Newsletter preferences are unavailable right now.';}
  finally{pending=false;for(const button of [submit,optOut])button.disabled=false;}
}
form.addEventListener('submit',event=>{event.preventDefault();if(consent.checked) void update({action:'subscribe',consent:true});});
optOut.addEventListener('click',()=>void update({action:'unsubscribe'}));
void update();
