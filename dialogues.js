const dialogueSeeds={};
function seedDialogue(id,cat,title,roles,lines){dialogueSeeds[id]={cat,title,roles,lines:lines.trim().split('\n').map((l,i)=>{const [pt,ru]=l.split('|');return {role:i%2,pt,ru}})}}
seedDialogue('cafe','Кофейня и ресторан','Утренний кофе',['Клиент','Официант'],`Bom dia!|Доброе утро!
Bom dia! Em que posso ajudar?|Доброе утро! Чем могу помочь?
Tem alguma mesa livre?|Есть свободный столик?
Sim, pode sentar-se junto à janela.|Да, можете сесть у окна.
Queria um café, por favor.|Я хотел бы кофе, пожалуйста.
Quer um café com leite?|Хотите кофе с молоком?
Sim, e um pacote de açúcar, por favor.|Да, и пакетик сахара, пожалуйста.
Com certeza. Mais alguma coisa?|Конечно. Что-нибудь ещё?
Não, obrigado.|Нет, спасибо.
Muito bem. É para já.|Хорошо. Сейчас принесу.
A conta, por favor.|Счёт, пожалуйста.
São dois euros e cinquenta.|Два евро пятьдесят.
Obrigado. Até logo!|Спасибо. До свидания!
Tenha um bom dia!|Хорошего дня!`);
seedDialogue('shop','Магазин','Покупки',['Покупатель','Продавец'],`Bom dia! Onde está o leite?|Доброе утро! Где молоко?
Está no corredor três.|В третьем проходе.
Tem leite sem lactose?|Есть молоко без лактозы?
Sim, está na prateleira de cima.|Да, на верхней полке.
Quanto custa?|Сколько стоит?
Um euro e vinte.|Один евро двадцать.
Posso pagar com cartão?|Можно оплатить картой?
Sim. Precisa de saco?|Да. Нужен пакет?
Não, obrigado. Até logo!|Нет, спасибо. До свидания!
Até logo!|До свидания!`);
seedDialogue('car','Автосервис','Запись в автосервис',['Клиент','Механик'],`Bom dia. Preciso de marcar uma revisão.|Доброе утро. Мне нужно записаться на ТО.
Qual é o modelo do carro?|Какая модель автомобиля?
É um Mercedes Vito.|Это Mercedes Vito.
Quantos quilómetros tem?|Какой пробег?
Tem cento e cinquenta mil quilómetros.|Сто пятьдесят тысяч километров.
Pode trazer o carro amanhã de manhã?|Можете привезти машину завтра утром?
Sim. Quanto tempo demora?|Да. Сколько времени займёт?
Deve ficar pronto à tarde.|Должна быть готова после обеда.
Está bem. Até amanhã!|Хорошо. До завтра!
Até amanhã!|До завтра!`);
seedDialogue('doctor','Врач и больница','На приёме',['Пациент','Врач'],`Bom dia, doutor.|Доброе утро, доктор.
Bom dia. O que se passa?|Доброе утро. Что случилось?
Tenho dores nas costas.|У меня болит спина.
Há quanto tempo?|Как давно?
Há três dias.|Три дня.
Tem febre?|У вас температура?
Não, mas dói quando me mexo.|Нет, но больно двигаться.
Vou examiná-lo.|Я вас осмотрю.
Está bem, obrigado.|Хорошо, спасибо.
Vamos ver o que podemos fazer.|Посмотрим, что можно сделать.`);
seedDialogue('work','Коллеги','Начало рабочего дня',['Я','Коллега'],`Bom dia! Tudo bem?|Доброе утро! Всё хорошо?
Tudo bem, e contigo?|Всё хорошо, а у тебя?
Também. O que temos de fazer hoje?|Тоже. Что нам нужно сделать сегодня?
Temos uma reunião às dez.|У нас совещание в десять.
Precisas de ajuda?|Тебе нужна помощь?
Sim, podes enviar-me o relatório?|Да, можешь отправить мне отчёт?
Claro, envio já.|Конечно, сейчас отправлю.
Obrigado! Até logo.|Спасибо! До встречи.
Até logo!|До встречи!`);
let activeDialogue='',dialogueRole='all',dialogueTranslation=true;const allDialogues=()=>Object.entries({...dialogueSeeds,...(data.dialogues||{})}).filter(([id,d])=>d&&!d.deleted&&Array.isArray(d.lines));
function playDialogue(){const d=allDialogues().find(([id])=>id===activeDialogue)?.[1];if(d)play(d.lines,Number($('rate').value),false)}
function renderDialogues(){const out=$('out'),cat=$('cat').value;out.replaceChildren(el('h2','Диалоги из реальной жизни'));document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));const entries=allDialogues().filter(([id,d])=>cat==='Все темы'||d.cat===cat);const selected=entries.find(([id])=>id===activeDialogue);out.append(btn('＋ Создать диалог',()=>editDialogue()));if(!selected){activeDialogue='';for(const [id,d] of entries){const a=el('article','');a.append(el('small',d.cat),el('h3',d.title),btn('Открыть',()=>{activeDialogue=id;dialogueRole='all';render()}));out.append(a)}if(!entries.length)out.append(el('p','В этой теме пока нет диалогов. Создайте свой.'));return}const [id,d]=selected;out.append(btn('← Все диалоги',()=>{stop();activeDialogue='';render()}),el('h3',d.title),btn('Изменить',()=>editDialogue(id,d)),btn('Удалить',()=>{if(confirm('Удалить диалог?')){data.dialogues={...(data.dialogues||{}),[id]:{deleted:true}};save();activeDialogue='';render()}}),btn('▶ Весь диалог',playDialogue),btn('■ Стоп',stop));const role=el('select','');for(const [v,t] of [['all','Обе роли'],['0',d.roles[0]],['1',d.roles[1]]]){const o=el('option',t);o.value=v;role.append(o)}role.value=dialogueRole;role.onchange=()=>{dialogueRole=role.value;render()};out.append(role,btn(dialogueTranslation?'Скрыть перевод':'Показать перевод',()=>{dialogueTranslation=!dialogueTranslation;render()}));for(const l of d.lines){const a=el('article','');a.style.marginLeft=l.role===0?'12%':'0';a.style.marginRight=l.role===1?'12%':'0';a.append(el('small',d.roles[l.role]));const hidden=dialogueRole===String(l.role);const h=el('h3',hidden?'Произнесите реплику…':l.pt);a.append(h);if(dialogueTranslation)a.append(el('p',l.ru));if(hidden)a.append(btn('Показать ответ',()=>{h.textContent=l.pt}));a.append(btn('🔊',()=>speak(l.pt,Number($('rate').value))));out.append(a)}}
function editDialogue(id,d){const m=$('modal');const draft=structuredClone(d||{cat:$('cat').value==='Все темы'?data.topics[0]:$('cat').value,title:'',roles:['Я','Собеседник'],lines:[]});m.replaceChildren(el('h2','Редактор диалога'));function field(label,value){const l=el('label',label),i=el('input','');i.value=value;l.append(i);m.append(l);return i}const title=field('Название',draft.title),r0=field('Роль 1',draft.roles[0]),r1=field('Роль 2',draft.roles[1]);const cat=el('select','');for(const t of data.topics){const o=el('option',t);o.value=t;cat.append(o)}cat.value=draft.cat;m.append(cat);const list=el('div','');m.append(list);function draw(){list.replaceChildren();draft.lines.forEach((l,i)=>{const a=el('article',''),r=el('select','');for(const n of [0,1]){const o=el('option',n===0?r0.value:r1.value);o.value=n;r.append(o)}r.value=l.role;r.onchange=()=>l.role=Number(r.value);const pt=el('textarea',''),ru=el('textarea','');pt.value=l.pt;ru.value=l.ru;pt.placeholder='Português';ru.placeholder='Русский';pt.oninput=()=>l.pt=pt.value;ru.oninput=()=>l.ru=ru.value;a.append(r,pt,ru,btn('↑',()=>{if(i>0){[draft.lines[i-1],draft.lines[i]]=[draft.lines[i],draft.lines[i-1]];draw()}}),btn('↓',()=>{if(i<draft.lines.length-1){[draft.lines[i+1],draft.lines[i]]=[draft.lines[i],draft.lines[i+1]];draw()}}),btn('Удалить реплику',()=>{draft.lines.splice(i,1);draw()}));list.append(a)})}draw();m.append(btn('＋ Реплика',()=>{draft.lines.push({role:draft.lines.length%2,pt:'',ru:''});draw()}));const pick=el('select','');function fill(){pick.replaceChildren();for(const p of orderedPhrases().filter(p=>p.cat===cat.value)){const o=el('option',p.pt);o.value=p.id;pick.append(o)}}cat.onchange=fill;fill();m.append(pick,btn('Добавить из разговорника',()=>{const p=data.phrases.find(p=>p.id===pick.value);if(p){draft.lines.push({role:draft.lines.length%2,pt:p.pt,ru:p.ru});draw()}}),btn('Сохранить',()=>{if(!title.value.trim()||!r0.value.trim()||!r1.value.trim()||!draft.lines.length||draft.lines.some(l=>!l.pt.trim()||!l.ru.trim()))return alert('Заполните название, роли и обе версии каждой реплики.');draft.title=title.value.trim();draft.roles=[r0.value.trim(),r1.value.trim()];draft.cat=cat.value;const key=id||crypto.randomUUID();data.dialogues={...(data.dialogues||{}),[key]:draft};save();activeDialogue=key;$('cat').value=draft.cat;m.close();render()}),btn('Отмена',()=>m.close()));m.showModal()}
