let trainingMode='ru', session=null, recognitionTraining=null;
const progress=()=>data.progress ||= {};
const day=86400000;
function trainingRender(){
 const out=$('out');out.replaceChildren();document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
 const pool=visible(), now=Date.now(), stats=progress();
 const due=pool.filter(p=>!stats[p.id]||stats[p.id].due<=now);
 out.append(el('p',`Фраз: ${pool.length} · К повторению: ${due.length} · Выучено: ${pool.filter(p=>stats[p.id]?.stage>=2).length}`));
 const a=el('article','');out.append(a);
 if(!session){a.append(el('h3','Умная тренировка'));const sel=el('select','');for(const [v,t] of [['ru','Русский → португальский'],['pt','Португальский → русский'],['listen','На слух'],['voice','Голосовой ответ']]){let o=el('option',t);o.value=v;sel.append(o)}sel.value=trainingMode;sel.onchange=()=>trainingMode=sel.value;a.append(sel);const start=(list)=>{session={queue:list.slice(0,20).map(p=>p.id),total:Math.min(20,list.length),done:0,revealed:false};trainingRender()};a.append(btn('Начать повторение',()=>start(due.sort((x,y)=>(stats[x.id]?.due||0)-(stats[y.id]?.due||0)))),btn('Тренировать любые фразы',()=>start([...pool].sort(()=>Math.random()-.5))));return;}
 while(session.queue.length&&!data.phrases.some(p=>p.id===session.queue[0]))session.queue.shift();
 if(!session.queue.length){a.append(el('h3','Тренировка завершена'),el('p',`Ответов: ${session.done}`),btn('Новая тренировка',()=>{session=null;trainingRender()}));return;}
 const p=data.phrases.find(p=>p.id===session.queue[0]);a.append(el('small',`${session.done} ответов · Осталось ${session.queue.length} · ${p.cat}`));
 a.append(el('h3',trainingMode==='listen'?'Прослушайте фразу':trainingMode==='pt'?p.pt:p.ru));
 function listen(){const v=voices.find(x=>isPT(x)&&x.name===$('voicePick').value)||voices.find(isPT);if(!v)return voiceInfo();stop();const u=new SpeechSynthesisUtterance(p.pt);u.voice=v;u.lang='pt-PT';u.rate=Number($('rate').value);currentUtterance=u;synth.speak(u);}
 if(trainingMode==='listen'||trainingMode==='pt'||session.revealed)a.append(btn('🔊 Прослушать',listen));
 if(trainingMode==='voice'&&!session.revealed){const msg=el('p','');const mic=btn('🎙 Ответить',()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){msg.textContent='Распознавание недоступно';return}if(recognitionTraining){recognitionTraining.stop();return}stop();const r=new SR();recognitionTraining=r;r.lang='pt-PT';r.onresult=e=>{const t=e.results[0][0].transcript;const clean=s=>norm(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim();msg.textContent='Распознано: '+t+' · '+(clean(t)===clean(p.pt)?'Совпадает с образцом':'Сравните с образцом; возможны другие правильные варианты.');};r.onerror=e=>msg.textContent='Ошибка: '+e.error;r.onend=()=>{recognitionTraining=null;mic.textContent='🎙 Ответить'};try{r.start();mic.textContent='⏹ Остановить';msg.textContent='Слушаю…'}catch(e){recognitionTraining=null;msg.textContent=e.message}});a.append(mic,msg);}
 if(!session.revealed)a.append(btn('Показать ответ',()=>{session.revealed=true;trainingRender()}));else{a.append(el('h3',p.pt),el('p',p.ru));for(const [label,grade] of [['Не знаю',0],['Запоминаю',1],['Выучил',2]])a.append(btn(label,()=>{let old=progress()[p.id];let stage=grade===2?Math.min(5,Math.max(2,(old?.stage||0)+1)):grade;let days=[0,1,3,7,14,30][stage];progress()[p.id]={stage,due:Date.now()+days*day,updated:Date.now()};session.queue.shift();if(grade===0)session.queue.push(p.id);session.done++;session.revealed=false;save();trainingRender()}));}
 a.append(btn('Завершить тренировку',()=>{if(recognitionTraining)recognitionTraining.abort();stop();session=null;trainingRender()}));
}
