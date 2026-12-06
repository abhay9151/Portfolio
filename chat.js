(()=>{
const C=window.CHAT_CONFIG||{},$=s=>document.querySelector(s);
const fab=$('#chatFab'),box=$('#chat'),msgs=$('#msgs'),form=$('#chatForm'),input=$('#chatInput');
let history=[],busy=false;
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n[-*] /g,'<br>• ').replace(/\n/g,'<br>').replace(/(https?:\/\/[^\s<)]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
function add(role,text){const d=document.createElement('div');d.className='m '+role;d.innerHTML=fmt(text);msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function open(v){box.hidden=!v;fab.classList.toggle('open',v);if(v){input.focus();if(!msgs.children.length)add('bot',"Hi! I'm Abhay's AI assistant. Ask me anything about his skills, projects, internship or achievements.")}}
fab.onclick=()=>open(box.hidden);$('#chatClose').onclick=()=>open(false);
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>send(b.textContent));
form.onsubmit=e=>{e.preventDefault();send(input.value)};
async function send(q){q=q.trim();if(!q||busy)return;busy=true;input.value='';add('me',q);
 history.push({role:'user',parts:[{text:q}]});
 const wait=add('bot','');wait.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';
 const body={systemInstruction:{parts:[{text:window.PROFILE}]},contents:history.slice(-12),
  generationConfig:{maxOutputTokens:1500,temperature:.5}};
 try{
  const key=(C.GEMINI_API_KEY||'').trim();
  const url=key?`https://generativelanguage.googleapis.com/v1beta/models/${C.MODEL||'gemini-3.5-flash-lite'}:generateContent?key=${key}`:C.PROXY;
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const txt=await r.text();let j;try{j=JSON.parse(txt)}catch{throw new Error((key?'':'No API key found in config.js. ')+'Server replied '+r.status)}
  if(!r.ok)throw new Error(j.error?.message||('HTTP '+r.status));
  const a=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
  if(!a)throw new Error('Empty answer (finish reason: '+(j.candidates?.[0]?.finishReason||j.promptFeedback?.blockReason||'unknown')+')');
  wait.innerHTML=fmt(a);history.push({role:'model',parts:[{text:a}]});
 }catch(err){history.pop();
  wait.innerHTML="I couldn't reach the AI right now. You can also email Abhay at abhaypratapsingh10d@gmail.com.<br><small style='opacity:.7'>Reason: "+esc(String(err.message||err))+"</small>";console.error(err)}
 busy=false;msgs.scrollTop=msgs.scrollHeight}
})();