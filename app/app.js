/* Us Two — shared app for two people.
   Runs on GitHub Pages (Firebase backend, settings in config.js)
   or as a Claude artifact (Claude's built-in database). */
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const INK='#2a0b16',st=`stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const dot=(x,y,r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const hp=(cx,cy,s,f)=>`<path d="M${cx} ${cy+4*s}C${cx-9*s} ${cy-2*s} ${cx-4*s} ${cy-9*s} ${cx} ${cy-3*s}C${cx+4*s} ${cy-9*s} ${cx+9*s} ${cy-2*s} ${cx} ${cy+4*s}Z" fill="${f}"/>`;
const EYES={dot:dot(36,44)+dot(64,44),happy:`<path d="M30 46q6-8 12 0M58 46q6-8 12 0" ${st}/>`,heart:hp(36,44,1.4,'#b0002a')+hp(64,44,1.4,'#b0002a'),
 closed:`<path d="M30 45q6 5 12 0M58 45q6 5 12 0" ${st}/>`,lidded:`<path d="M29 42h14M57 42h14" ${st}/>`+dot(36,46,3.5)+dot(64,46,3.5),
 sly:`<path d="M29 42h14M57 42h14M58 31l12-5" ${st}/>`+dot(37,46,3.5)+dot(65,46,3.5),up:dot(39,39)+dot(67,39),
 sad:dot(36,46)+dot(64,46)+`<path d="M28 38l12-5M72 38l-12-5" ${st}/>`,angry:dot(36,46)+dot(64,46)+`<path d="M28 34l14 6M72 34l-14 6" ${st}/>`};
const MOUTH={smile:`<path d="M34 62q16 16 32 0" ${st}/>`,big:`<path d="M32 60q18 24 36 0z" fill="${INK}"/>`,smirk:`<path d="M38 67q14 5 26-7" ${st}/>`,
 frown:`<path d="M36 72q14-12 28 0" ${st}/>`,flat:`<path d="M38 68h24" ${st}/>`,wavy:`<path d="M34 68q4-5 8 0t8 0t8 0t8 0" ${st}/>`,
 o:`<ellipse cx="50" cy="68" rx="5" ry="6" fill="${INK}"/>`,tongue:`<path d="M34 62q16 16 32 0" ${st}/><path d="M45 68q5 12 10 0z" fill="#ff5d7a"/>`};
const EXTRA={blush:`<circle cx="25" cy="58" r="6.5" fill="#ff3d6e" opacity=".35"/><circle cx="75" cy="58" r="6.5" fill="#ff3d6e" opacity=".35"/>`,
 tear:`<path d="M68 52q5 9 0 12q-5-3 0-12z" fill="#d6f0ff" stroke="${INK}" stroke-width="1.5"/>`,sweat:`<path d="M79 28q5 8 0 10q-5-2 0-10z" fill="#d6f0ff" stroke="${INK}" stroke-width="1.5"/>`};
const MOODS=[['happy','Happy','#ffc533','happy','big'],['loved','In love','#ff7a9a','heart','smile','blush'],['horny','Horny','#ff4d6d','sly','smirk','blush'],
 ['playful','Playful','#3cc6a0','dot','tongue'],['missing','Missing you','#a493ff','up','o'],['hug','Need a hug','#f5a3c7','closed','smile','blush'],
 ['sad','Sad','#5b8def','sad','frown','tear'],['tired','Tired','#b2aecb','closed','flat'],['stressed','Stressed','#ff9f43','dot','wavy','sweat'],
 ['angry','Angry','#c0392b','angry','frown'],['bored','Bored','#7fb7a4','lidded','flat']];
const MOOD={};MOODS.forEach(([k,l,c,e,m,x])=>MOOD[k]={k,l,c,e,m,x});MOOD.none={k:'none',l:'No check-in yet',c:'#e3cfd6',e:'dot',m:'flat'};
const face=k=>{const m=MOOD[k]||MOOD.none;return `<svg class="face" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="${m.c}"/><ellipse cx="37" cy="30" rx="13" ry="7" fill="#fff" opacity=".3"/>${EYES[m.e]}${MOUTH[m.m]}${m.x?EXTRA[m.x]:''}</svg>`};
const heartSvg=(f,s=22,o='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" ${o}><path d="M12 21C3 14 2 8 6 5.5 9 3.6 11 5.5 12 7c1-1.5 3-3.4 6-1.5 4 2.5 3 8.5-6 15.5z" fill="${f}"/></svg>`;

/* ---------- content ---------- */
const OPENW={sad:"you're sad",miss:"you miss me",sleep:"you can't sleep",mad:"you're mad at me",bad:"you had a bad day",smile:"you need a smile",bday:"it's your birthday",anniv:"it's our anniversary"};
const WYR_C=[["Cuddle all day in bed","Go on an adventure all day"],["Only text for a week","Only voice notes for a week"],["Have breakfast in bed","Have a candlelit dinner"],["Relive our first date","Skip to our 10-year anniversary"],["Know everything I'm thinking","Feel everything I'm feeling"],["Slow dance in the kitchen","Sing karaoke together in public"],["Matching outfits for a day","Swap phones for a day"],["A beach trip","A mountain cabin trip"],["Never argue again","Always make up with kisses"],["Get a pet together","Plan a trip together"],["Watch movies all night","Talk all night"],["Cook together","Order in and lie on the floor"],["Receive a handwritten letter","Receive a surprise gift"],["Have a secret language","Have a secret handshake"],["Go back to how we met","Jump to our wedding day"],["A long massage","A long kiss"],["Be famous together","Be rich and unknown together"],["Road trip with no plan","Holiday with every hour planned"],["Spend a day in your shoes","You spend a day in mine"],["Stay in pyjamas all weekend","Dress up for a night out"],["Morning people together","Night owls together"],["Rain walk holding hands","Sunset on a rooftop"],["Love songs written about us","A movie made about us"],["Breakfast date","Midnight date"]];
const DECKS_C={deep:["What's a moment with me you replay in your head?","What do you think we're best at as a couple?","What's something you've never told me but want to?","When did you first know you liked me?","What scares you most about the future?","What does home feel like to you?","What's one thing I do that makes you feel safe?","What's a dream you haven't said out loud yet?","How do you like to be comforted when you're sad?","What's something you want us to get better at?","Which version of yourself are you trying to become?","What's a memory from childhood that shaped you?","What do you need more of from me lately?","What's the kindest thing anyone has ever done for you?","Where do you see us in five years?"],
 fun:["What's the weirdest food combo you secretly love?","If we were a movie, what genre would we be?","What song would play when you walk into a room?","Describe me using only three emojis — out loud.","What's your most useless talent?","If you could swap lives with a celebrity for a day, who?","What's the funniest thing that's happened to us?","Which of us would survive a zombie apocalypse longer?","What's your guilty-pleasure show?","Make up a nickname for me right now.","What would your perfect lazy Sunday look like?","If we opened a business together, what would it be?","Do your best impression of me.","What's something you'd never do even for a million naira?","What's the most embarrassing thing you've googled?"],
 flirty:["What did you notice about me first?","What's your favourite thing I wear?","Describe our perfect date night in detail.","Where do you most want to kiss me right now?","What's a compliment you've been holding back?","What's something I do that drives you crazy — in a good way?","Which photo of me is your favourite?","What's one thing you'd do with me if we had a whole day alone?","Rate our last kiss out of 10, and explain.","What's the most attractive thing about my personality?","Tell me about a time you couldn't stop thinking about me.","What would you whisper to me right now?","If you could plan a surprise for me tonight, what would it be?"],
 dare:["Send me a voice note saying three things you love about me.","Send the last photo in your camera roll.","Text me a song that reminds you of us.","Write me a two-line poem right now.","Change your wallpaper to a photo of us for a day.","Call me and sing the first line of any love song.","Send me a selfie making your best flirty face.","Tell me a secret in under 10 words.","Plan our next date in one text — go.","Send me a voice note in your sexiest voice saying good night.","Describe me in one word, then defend it.","Send me a screenshot of your most recent search."]};
const DECKN_C={deep:'Deep',fun:'Fun',flirty:'Flirty',dare:'Dares'};
const DAILY_C=["What made you smile today?","What's one thing you appreciate about me this week?","If we could teleport anywhere tonight, where would we go?","What's a small thing I do that you love?","What's been on your mind lately?","Describe your perfect day with me in three words.","What's a song that reminds you of us?","What's something you're proud of yourself for?","What's one thing you want us to try this month?","What did you dream about last night?","When do you feel most loved by me?","What's your favourite memory of us so far?","What's something new you learned recently?","What would you cook for me if you had to impress me?","What's a habit of mine you find cute?","What's one thing stressing you that I can help with?","If our love story was a book, what would this chapter be called?","What's the best compliment you've ever received?","What do you miss most when we're apart?","What's a place you want us to visit together?","What's your current comfort food?","What's something you've never told anyone?","How would you describe us to a stranger?","What are you looking forward to this week?","Which of our inside jokes is your favourite?","What's a fear you've overcome?","What's one thing you'd change about how we spend time together?","What's something I said that stuck with you?","What's your love language today?","What's a goal you want me to cheer you on for?","What's the most spontaneous thing you want to do with me?","What would you name our future pet?","What's the first thing you thought when you saw me?","What's a movie we should watch together next?","What's one word for how you feel about us right now?","What's a promise you want to make me?","What's your favourite way to spend a rainy day?","What's something you want to learn together?","What part of your day would you invite me into if you could?","What makes you feel calm?","What do you think our first argument taught us?","Where do you see yourself in a year?","What's your favourite thing about our conversations?","What's a little luxury you'd love right now?","What tradition do you want us to start?"];
const IDEAS_C=[["Movie night with a blanket fort","home cheap"],["Cook a new recipe together","home cheap"],["Paint each other badly, then swap","home cheap"],["Karaoke night in the living room","home cheap"],["Build a playlist of 'our songs'","home cheap"],["Breakfast in bed for each other","home cheap"],["Game night: Ludo, Whot or cards","home cheap"],["Write letters to open in a year","home cheap"],["Bake something messy","home cheap"],["Spa night: face masks and music","home cheap"],["Look through old photos together","home cheap"],["Try a new dance routine from TikTok","home cheap"],["Suya and a late-night drive","out cheap"],["Sunset walk on the beach","out cheap"],["Canopy walk at Lekki Conservation Centre","out"],["Day trip to Tarkwa Bay","out"],["Visit Nike Art Gallery","out cheap"],["Catch a play at Terra Kulture","out"],["Picnic at Freedom Park or a quiet garden","out cheap"],["Try a restaurant neither of you has been to","out"],["Go-karting or bowling","out"],["Ice cream crawl — rate three spots","out cheap"],["Visit a bookstore and pick a book for each other","out cheap"],["Cinema date with too much popcorn","out"],["Take a pottery or painting class","out"],["Market date: shop ingredients and cook together","out cheap"],["Rooftop dinner","out"],["Photo walk — take portraits of each other","out cheap"],["Visit a museum or exhibition","out cheap"],["Boat ride on the lagoon","out"],["Try street food you've never had","out cheap"],["Arcade night","out"],["Go to a live music night","out"],["Stargaze somewhere quiet","out cheap"],["Do a workout class together","out"],["Volunteer together for a day","out cheap"]];
const GAMES=[['ttt','Tic-tac-toe','Three in a row wins'],['c4','Connect Four','Drop discs, connect four'],['wyr','Would you rather','Pick, then see if you match'],['deck','Question cards','Deep, fun, flirty or dares'],['word','Guess my word','Hangman with hearts'],['rps','Rock paper scissors','Pick secretly, then reveal']];

/* ---------- friends versions of the content (space kind "friends") ---------- */
const WYR_F=[["Road trip with no plan","Holiday with every hour planned"],["Only text for a week","Only voice notes for a week"],["Movie marathon all night","Talk until sunrise"],["Swap phones for a day","Swap wardrobes for a day"],["Have a secret language","Have a secret handshake"],["Be famous together","Be rich and unknown together"],["Cook together","Order in and lie on the floor"],["A beach day","A mountain cabin weekend"],["Know everything I'm thinking","Never keep a secret from me again"],["Karaoke in public","A dance battle in public"],["Morning people together","Night owls together"],["Start a business together","Start a podcast together"],["Relive the day we met","Skip to us at 60"],["Matching outfits for a day","Matching tattoos forever"],["Receive a handwritten letter","Receive a surprise gift"],["Stay in pyjamas all weekend","Dress up for a night out"],["Spend a day in your shoes","You spend a day in mine"],["Rain walk with snacks","Sunset on a rooftop"],["Always be 10 minutes early","Always be 20 minutes late"],["A movie made about our friendship","A song written about us"],["Live next door to each other","Live in the same house"],["Lose your phone for a week","Lose your voice for a week"]];
const DECKS_F={deep:["What's a moment with me you replay in your head?","What do you think we're best at as friends?","What's something you've never told me but want to?","What did you first think of me when we met?","What scares you most about the future?","What does home feel like to you?","What's one thing I do that makes you feel safe?","What's a dream you haven't said out loud yet?","How do you like to be comforted when you're sad?","What's something you want us to get better at?","Which version of yourself are you trying to become?","What's a memory from childhood that shaped you?","What do you need more of from me lately?","What's the kindest thing anyone has ever done for you?","Where do you see us in five years?"],
 fun:DECKS_C.fun,
 dare:["Send me a voice note saying three things you like about me.","Send the last photo in your camera roll.","Text me a song that reminds you of us.","Write me a two-line poem right now.","Change your wallpaper to a photo of us for a day.","Call me and sing the first line of any song I pick.","Send me a selfie making your worst face.","Tell me a secret in under 10 words.","Plan our next hangout in one text — go.","Send me a voice note in your best news-reader voice.","Describe me in one word, then defend it.","Send me a screenshot of your most recent search."]};
const DECKN_F={deep:'Deep',fun:'Fun',dare:'Dares'};
const DAILY_F=["What made you smile today?","What's one thing you appreciate about me this week?","If we could teleport anywhere tonight, where would we go?","What's been on your mind lately?","Describe your perfect day in three words.","What's a song that reminds you of us?","What's something you're proud of yourself for?","What's one thing you want us to try this month?","What did you dream about last night?","What's your favourite memory of us so far?","What's something new you learned recently?","What would you cook if you had to impress me?","What's one thing stressing you that I can help with?","What's the best compliment you've ever received?","What's a place you want us to visit together?","What's your current comfort food?","How would you describe our friendship to a stranger?","What are you looking forward to this week?","Which of our inside jokes is your favourite?","What's a fear you've overcome?","What's something I said that stuck with you?","What's a goal you want me to cheer you on for?","What's the most spontaneous thing you want to do with me?","What's a movie we should watch together next?","What's your favourite way to spend a rainy day?","What's something you want to learn together?","What makes you feel calm?","Where do you see yourself in a year?","What's a little luxury you'd love right now?","What tradition do you want us to start?","What's the last thing that made you laugh out loud?","Who's someone you admire, and why?"];
const IDEAS_F=IDEAS_C.filter(([t])=>!/Breakfast in bed/.test(t));
let WYR=WYR_C,DECKS=DECKS_C,DECKN=DECKN_C,DAILY=DAILY_C,IDEAS=IDEAS_C,KIND='couple',JARN='Love jar';
const SPACE={id:null,code:'',kind:'couple',members:[]};
const okMood=([k])=>!(KIND==='friends'&&k==='horny');
function applyKind(k){KIND=k==='friends'?'friends':'couple';const F=KIND==='friends';SPACE.kind=KIND;document.documentElement.dataset.kind=KIND;
 WYR=F?WYR_F:WYR_C;DECKS=F?DECKS_F:DECKS_C;DECKN=F?DECKN_F:DECKN_C;DAILY=F?DAILY_F:DAILY_C;IDEAS=F?IDEAS_F:IDEAS_C;
 GAMES[3][2]=F?'Deep, fun or dares':'Deep, fun, flirty or dares';MOOD.loved.l=F?'Feeling loved':'In love';MOODS[1][1]=MOOD.loved.l;
 PARTNER=F?'your friend':'your person';JARN=F?'Note jar':'Love jar';
 document.querySelectorAll('[data-f]').forEach(e=>{if(e.dataset.c==null)e.dataset.c=e.textContent;e.textContent=F?e.dataset.f:e.dataset.c});
 document.querySelectorAll('[data-fp]').forEach(e=>{if(e.dataset.cp==null)e.dataset.cp=e.placeholder;e.placeholder=F?e.dataset.fp:e.dataset.cp});
 rMoodGrid();if(started)renderAll()}
const waitText=()=>SPACE.code?`Not here yet. Your invite code is ${SPACE.code}`:'Not here yet';

/* ---------- state ---------- */
let skinPicked=false,db=null,me=null,ro=false,selMood=null,lview='in',game='ttt',moodInit=false,greeted=false,itype='any',curIdea=null,started=false;
const S={people:{},moods:{},log:[],letters:[],rem:[],games:{},nudges:{},couple:{},bucket:[],answers:[],jar:[],mem:[],songs:[]};
const B={kind:null,signOut:null,email:''};
const busy={};
const pid=()=>Object.keys(S.people).find(id=>id!==me&&(!SPACE.members.length||SPACE.members.includes(id)))||null;
let PARTNER='your person';
const callThem=()=>(S.people[me]?.callThem||'').trim()||'';
const nm=id=>id&&id===me?(S.people[me]?.nick||'You'):(callThem()||(id&&S.people[id]?.nick)||PARTNER);
const Nm=id=>{const n=nm(id);return n.charAt(0).toUpperCase()+n.slice(1)};
const ago=t=>{if(!t)return'';const s=(Date.now()-t)/1000;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';if(s<604800)return Math.floor(s/86400)+'d ago';return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'})};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pday=s=>{const [y,m,d]=(s||'').split('-').map(Number);return y?new Date(y,m-1,d):null};
const dayNo=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const qFor=s=>DAILY[((dayNo(s)%DAILY.length)+DAILY.length)%DAILY.length];
const okImg=s=>typeof s==='string'&&s.length<400000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const okUrl=s=>typeof s==='string'&&/^https:\/\/[^\s"'<>]+$/.test(s);
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3800)}
function banner(t){const b=$('#banner');b.textContent=t||'';b.hidden=!t}
async function W(fn){if(!db||!me){toast('Not connected yet — sign in first.');return false}
 if(ro){toast("You can only view this page.");return false}
 try{await fn();return true}catch(e){console.warn(e);toast(e?.code==='quota_exceeded'?'Storage is full — delete a few old things first.':e?.code==='invalid_argument'?"Couldn't save — check you're signed in with the right account.":"Couldn't save. Try again.");return false}}
function hearts(n=12){for(let i=0;i<n;i++){const s=document.createElement('div');s.className='float';s.style.left=(5+Math.random()*90)+'vw';s.style.animationDelay=(Math.random()*.8)+'s';s.innerHTML=heartSvg(['#ff7a9a','#ff4d6d','#ffc533'][i%3],18+Math.random()*22);document.body.append(s);setTimeout(()=>s.remove(),3600)}}
const focusIn=sel=>!!document.activeElement?.closest(sel);

/* show unexpected errors on screen, so a screenshot tells us what broke */
const showErr=m=>{const b=$('#banner');if(b&&b.hidden){b.textContent='Something went wrong: '+String(m).slice(0,140)+' — send a screenshot of this.';b.hidden=false}};
addEventListener('error',e=>{if(e.message)showErr(e.message)});
addEventListener('unhandledrejection',e=>{const r=e.reason;if(r&&r.code&&/^auth\//.test(r.code))return;showErr(r?.message||r)});
const IN_APP=/FBAN|FBAV|Instagram|WhatsApp|Snapchat|Line\/|TikTok|musical_ly|Twitter|; wv\)/i.test(navigator.userAgent);
/* ---------- notifications (GitHub version) ---------- */
async function notify(title,body){if(B.kind!=='firebase'||!('Notification'in window)||Notification.permission!=='granted'||!document.hidden)return;
 try{const r=await navigator.serviceWorker?.getRegistration();if(r)r.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:title});else new Notification(title,{body,icon:'icon-192.png'})}catch(_){}}
const seen={};
function fresh(key,docs){const ids=docs.map(d=>d.id);if(!seen[key]){seen[key]=new Set(ids);return[]}const n=docs.filter(d=>!seen[key].has(d.id));ids.forEach(i=>seen[key].add(i));return n}

/* ---------- render: header + hero ---------- */
function rHead(){const p=pid();let sub=me?`${Nm(me)} & ${Nm(p)}`:'Your little shared corner';
 const since=pday(S.couple.since);if(since){const d=Math.floor((new Date().setHours(0,0,0,0)-since)/864e5);if(d>=0)sub+=` · ${d.toLocaleString()} days together`}
 $('#sub').textContent=sub;$('#rw option[value=them]').textContent=Nm(p);document.querySelectorAll('.pname').forEach(e=>e.textContent=nm(p));
 const n=p&&S.nudges[p];const ib=$('#inbox');
 if(n&&n.at&&Date.now()-n.at<7*864e5){const w={kiss:'sent you a kiss',hug:'sent you a hug',think:"is thinking of you"}[n.kind]||'poked you';ib.textContent=`${Nm(p)} ${w} · ${ago(n.at)}`}else ib.textContent='';
}
function card(id,isMe){const m=id?S.moods[id]:null,md=MOOD[m?.mood]||MOOD.none;const lv=Math.max(0,Math.min(5,Number(m?.lvl)||0));
 return `<div class="pc">${face(md.k)}<div class="pn">${esc(isMe&&!id?'You':Nm(id))}${isMe?' <span class="mute small">(you)</span>':''}</div>
 <div class="pm">${esc(md.l)}</div>${lv?`<div class="lvl" aria-label="${lv} of 5">${'●'.repeat(lv)}${'○'.repeat(5-lv)}</div>`:''}
 ${m?.note?`<p class="hand">“${esc(m.note)}”</p>`:''}<div class="pt">${m?esc(ago(m.at)):id?'Tap a mood below':waitText()}</div></div>`}
function rHero(){$('#duo').innerHTML=card(me,true)+`<div class="beat">${heartSvg('#ff4d6d','100%','style="width:100%;height:auto"')}</div>`+card(pid(),false)}

/* ---------- mood ---------- */
function rMoodGrid(){$('#mg').innerHTML=MOODS.filter(okMood).map(([k,l])=>`<button type="button" data-mood="${k}" aria-pressed="${selMood===k}">${face(k)}${esc(l)}</button>`).join('')}
function rLog(){const l=S.log;$('#log').innerHTML=l.length?l.slice(0,20).map(x=>`<li>${face(x.mood)}<div><b>${esc(Nm(x.who))}</b> felt <b>${esc((MOOD[x.mood]||MOOD.none).l.toLowerCase())}</b> <span class="mute small">· ${esc(ago(x.at))}</span>${x.note?`<div class="hand">“${esc(x.note)}”</div>`:''}</div></li>`).join(''):'<li class="empty">No check-ins yet. Be the first.</li>';
 const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-6+i);return d});
 const last=(who,d)=>{const a=d.getTime(),b=a+864e5;return S.log.find(x=>x.who===who&&x.at>=a&&x.at<b)};
 const row=who=>`<div class="who">${esc(Nm(who))}</div>`+days.map(d=>{const x=who&&last(who,d);return x?`<div title="${esc((MOOD[x.mood]||MOOD.none).l)}">${face(x.mood)}</div>`:'<div class="blank"></div>'}).join('');
 $('#week').innerHTML='<div></div>'+days.map(d=>`<div class="dl">${d.toLocaleDateString(undefined,{weekday:'narrow'})}</div>`).join('')+row(me)+row(pid())}

/* ---------- today: question, jar, songs ---------- */
function rToday(){const today=ymd(new Date()),p=pid();
 $('#qdate').textContent='Question of the day · '+new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
 $('#qtext').textContent=qFor(today);
 const mine=S.answers.find(a=>a.day===today&&a.who===me),theirs=p&&S.answers.find(a=>a.day===today&&a.who===p);
 $('#qp').innerHTML=!p?`<p class="mute">Once ${esc(nm(null))} joins, you’ll see each other’s answers here.</p>`:theirs?(mine?`<div class="ans"><b>${esc(Nm(p))}</b><span class="hand">${esc(theirs.text)}</span></div>`:`<p class="mute"><b>${esc(Nm(p))} has answered.</b> Answer to see what they said.</p>`):`<p class="mute">${esc(Nm(p))} hasn’t answered yet.</p>`;
 if(!focusIn('#qme'))$('#qme').innerHTML=mine&&!$('#qme').dataset.edit?`<div class="ans"><b>You</b><span class="hand">${esc(mine.text)}</span></div><button class="x" data-qedit>Edit my answer</button>`
  :`<form id="qf"><label for="qa">Your answer</label><textarea id="qa" maxlength="600" required style="min-height:100px">${esc(mine?.text||'')}</textarea><div class="row" style="margin-top:10px"><button class="pri">${mine?'Update':'Answer'}</button></div></form>`;
 const byDay={};S.answers.filter(a=>a.day!==today).forEach(a=>(byDay[a.day]=byDay[a.day]||{})[a.who]=a);
 const pastDays=Object.keys(byDay).sort().reverse().slice(0,10);
 $('#qpast').innerHTML=pastDays.length?pastDays.map(d=>{const g=byDay[d],both=g[me]&&p&&g[p];return `<li><div class="small mute">${esc(pday(d).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}))}</div><b>${esc(qFor(d))}</b>${[me,p].filter(Boolean).map(w=>g[w]&&(both||w===me)?`<div><span class="small mute">${esc(Nm(w))}:</span> <span class="hand">${esc(g[w].text)}</span></div>`:'').join('')}${!both&&g[p]&&!g[me]?`<div class="small mute">${esc(Nm(p))} answered — you missed this one.</div>`:''}</li>`}).join(''):'<li class="empty">Your answers will collect here day by day.</li>';
 const fromThem=S.jar.filter(j=>j.by!==me).length,fromMe=S.jar.filter(j=>j.by===me).length;
 $('#jarc').textContent=fromThem?`${fromThem} note${fromThem>1?'s':''} from ${nm(p)} inside. You’ve added ${fromMe}.`:`No notes from ${nm(p)} yet. You’ve added ${fromMe}.`;
 $('#jarPull').disabled=!fromThem;
 const pts=[[30,96],[50,100],[68,94],[38,80],[58,82],[28,64],[46,66],[66,68],[36,50],[56,52]];
 $('#jarsvg').innerHTML=`<rect x="22" y="8" width="52" height="12" rx="4" fill="var(--sun)"/><path d="M26 22h44q8 6 8 18v60q0 12-12 12H30q-12 0-12-12V40q0-12 8-18z" fill="var(--blush)" stroke="var(--pri)" stroke-width="3"/>`+pts.slice(0,Math.min(10,S.jar.length)).map(([x,y],i)=>`<g transform="translate(${x-9} ${y-9}) rotate(${(i*37)%40-20} 9 9)">${heartSvg(i%2?'#ff7a9a':'#ff4d6d',18).replace('<svg ','<svg x="0" y="0" ')}</g>`).join('')+`<path d="M26 34q-4 30 0 60" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>`;
 const latest=[me,p].filter(Boolean).map(w=>S.songs.find(x=>x.by===w)).filter(Boolean).sort((a,b)=>b.at-a.at);
 $('#songs').innerHTML=latest.length?latest.map(x=>`<div class="song">${coverHtml(x,44)}<div><b>${esc(x.title)}${x.artist?' — '+esc(x.artist):''}</b><span class="small mute">from ${esc(Nm(x.by))} · ${esc(ago(x.at))}</span>${x.note?`<div class="hand">${esc(x.note)}</div>`:''}</div></div>`).join(''):'<p class="empty">No songs yet. Share one in the Music tab.</p>'}

/* ---------- music ---------- */
const TAGS={ours:'Reminds me of us',love:'Love song',miss:'For when you miss me',vibe:'Just vibes',hype:'Hype',night:'Late night',slow:'Slow dance',sad:'Sad hours'};
const REACTS=[['love','Love it'],['repeat','On repeat'],['nah','Not my vibe']];
const OPENL={spotify:'Open in Spotify',youtube:'Open on YouTube',apple:'Open in Apple Music',audiomack:'Open in Audiomack',boomplay:'Open in Boomplay',link:'Open link'};
const okCover=u=>typeof u==='string'&&/^https:\/\/(i\.scdn\.co|mosaic\.scdn\.co|[a-z0-9-]+\.spotifycdn\.com|i\.ytimg\.com)\/[^\s"'<>]+$/.test(u);
function parseLink(u){if(!okUrl(u))return null;let m;
 if((m=u.match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]{10,})/)))return{src:'spotify',type:m[1],id:m[2],embed:`https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator`,h:m[1]==='track'||m[1]==='episode'?152:352};
 if((m=u.match(/^https:\/\/(?:www\.|m\.|music\.)?youtube\.com\/watch\?(?:[^#]*&)?v=([\w-]{11})/)||u.match(/^https:\/\/youtu\.be\/([\w-]{11})/)||u.match(/^https:\/\/(?:www\.)?youtube\.com\/shorts\/([\w-]{11})/)))return{src:'youtube',id:m[1],embed:`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1`,h:220,cover:`https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`};
 return{src:/music\.apple\.com/.test(u)?'apple':/audiomack\.com/.test(u)?'audiomack':/boomplay/.test(u)?'boomplay':/spotify/.test(u)?'spotify':'link'}}
const hue=t=>{let h=0;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))>>>0;return h%360};
function coverHtml(x,sz=64){const c=okCover(x.cover)?x.cover:parseLink(x.link)?.cover;const h=hue(x.title+x.artist);
 return c?`<img class="cover" src="${esc(c)}" alt="" loading="lazy" style="width:${sz}px;height:${sz}px;background:hsl(${h} 55% 42%)" referrerpolicy="no-referrer" onerror="this.removeAttribute('src');this.alt=''">`
 :`<svg class="cover" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="10" fill="hsl(${h} 55% 42%)"/><circle cx="32" cy="32" r="22" fill="#111"/><circle cx="32" cy="32" r="16" fill="none" stroke="#333"/><circle cx="32" cy="32" r="8" fill="hsl(${(h+40)%360} 80% 65%)"/><circle cx="32" cy="32" r="1.6" fill="#111"/></svg>`}
let mfil='all',playing=null,curEmbed=null;
const canEmbed=()=>B.kind==='firebase';
function turntable(x){const c=x&&(okCover(x.cover)?x.cover:parseLink(x.link)?.cover);const h=hue(x?x.title+x.artist:'');
 const grooves=[92,84,76,68,60,52,46].map(r=>`<circle cx="140" cy="125" r="${r}" fill="none" stroke="#262626" stroke-width="1.2"/>`).join('');
 return `<svg class="tt" viewBox="0 0 320 250" role="img" aria-label="Turntable"><defs><clipPath id="lbl"><circle cx="140" cy="125" r="34"/></clipPath><linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
 <rect x="6" y="8" width="308" height="234" rx="24" fill="var(--berry)"/><rect x="6" y="8" width="308" height="234" rx="24" fill="url(#pl)"/>
 <circle cx="140" cy="128" r="106" fill="#000" opacity=".35"/>
 <g class="vinyl"><circle cx="140" cy="125" r="102" fill="#0e0e0e"/>${grooves}<path d="M70 70a95 95 0 0 1 60-38" stroke="#fff" stroke-opacity=".16" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M210 180a95 95 0 0 1-50 36" stroke="#fff" stroke-opacity=".08" stroke-width="6" fill="none" stroke-linecap="round"/>
 <circle cx="140" cy="125" r="34" fill="hsl(${h} 70% 55%)"/>${c?`<image href="${esc(c)}" x="106" y="91" width="68" height="68" clip-path="url(#lbl)" preserveAspectRatio="xMidYMid slice"/>`:`<path d="M140 95a30 30 0 0 1 26 15" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>`}<circle cx="140" cy="125" r="4.5" fill="#e8e2dc"/></g>
 <g class="arm"><circle cx="282" cy="40" r="16" fill="#d9d2cb"/><circle cx="282" cy="40" r="7" fill="#8a837c"/><path d="M282 40L262 162L222 188" stroke="#eee8e2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="208" y="180" width="24" height="15" rx="4" fill="#d9d2cb" transform="rotate(33 220 187)"/></g>
 <circle cx="286" cy="208" r="11" fill="var(--sun)"/><circle cx="256" cy="216" r="5" fill="var(--pri)"/><rect x="28" y="214" width="46" height="8" rx="4" fill="#fff" opacity=".18"/></svg>`}
function reactRow(x){const p=pid(),mineSong=x.by===me,r=x.react||{};
 if(mineSong){const t=p&&r[p];return t?`<p class="small" style="margin:8px 0 0"><b>${esc(Nm(p))}:</b> ${esc((REACTS.find(z=>z[0]===t)||[0,''])[1])}</p>`:''}
 return `<div class="reacts">${REACTS.map(([k,l])=>`<button type="button" data-react="${k}" data-sid="${esc(x.id)}" aria-pressed="${r[me]===k}">${l}</button>`).join('')}</div>`}
function songTools(x){const L=parseLink(x.link);const heard=x.by!==me&&!(x.heard||{})[me];
 return `<div class="mtools">${L&&L.embed&&canEmbed()?`<button type="button" class="pri" data-play="${esc(x.id)}">${playing===x.id?'Playing':'Play here'}</button>`:''}${okUrl(x.link)?`<a href="${esc(x.link)}" target="_blank" rel="noopener" data-heard="${esc(x.id)}">${OPENL[L?.src||'link']}</a>`:''}<button type="button" data-pin="${esc(x.id)}" class="${x.pin?'on':''}">${x.pin?'On our soundtrack':'Add to soundtrack'}</button>${x.by===me?`<button type="button" class="x" data-sdel="${esc(x.id)}">Delete</button>`:''}</div>`}
function deckSong(){const p=pid();return S.songs.find(x=>x.id===playing)||S.songs.find(x=>x.by===p)||S.songs[0]||null}
function rMusic(){const p=pid(),x=deckSong();
 $('#deck').classList.toggle('playing',!!playing&&!!x&&x.id===playing);
 $('#deckart').innerHTML=turntable(x);
 $('#deckinfo').innerHTML=x?`<small>${playing===x.id?'Now playing':'On rotation'}</small><h2>${esc(x.title)}</h2><p class="by">${x.artist?esc(x.artist)+' · ':''}from ${esc(Nm(x.by))}, ${esc(ago(x.at))}${x.tag&&TAGS[x.tag]?` <span class="tag">${esc(TAGS[x.tag])}</span>`:''}</p>${x.note?`<p class="hand">“${esc(x.note)}”</p>`:''}${reactRow(x)}${songTools(x)}${S.songs.some(z=>z.pin)?`<div class="mtools"><button type="button" data-shuffle>Shuffle our soundtrack</button></div>`:''}`
  :`<small>Nothing spinning yet</small><h2>Your shared record player</h2><p class="by">Share a song below and it lands here for ${esc(nm(p))}.</p>`;
 document.querySelectorAll('#mfil button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.mf===mfil);if(b.dataset.mf==='them')b.textContent='From '+Nm(p)});
 const L=S.songs.filter(z=>mfil==='all'||(mfil==='me'?z.by===me:mfil==='them'?z.by!==me:mfil==='pin'?z.pin:(z.by!==me&&!(z.heard||{})[me])));
 const pins=S.songs.filter(z=>z.pin).length;
 $('#mstat').textContent=S.songs.length?`${S.songs.length} song${S.songs.length>1?'s':''} shared · ${pins} on our soundtrack`:'';
 $('#mlist').innerHTML=L.length?L.map(z=>`<div class="msong">${coverHtml(z)}<div><b>${esc(z.title)}</b>${z.by!==me&&!(z.heard||{})[me]?'<span class="new">New</span>':''}<div class="small mute">${z.artist?esc(z.artist)+' · ':''}from ${esc(Nm(z.by))} · ${esc(ago(z.at))}${z.tag&&TAGS[z.tag]?` <span class="tag">${esc(TAGS[z.tag])}</span>`:''}</div>${z.note?`<div class="hand">“${esc(z.note)}”</div>`:''}${reactRow(z)}${songTools(z)}</div></div>`).join('')
  :`<p class="empty">${mfil==='pin'?'Nothing on your soundtrack yet. Tap “Add to soundtrack” on a song you both love.':mfil==='new'?'You’re all caught up.':'No songs here yet.'}</p>`;
 const pl=$('#player');const want=playing&&S.songs.find(z=>z.id===playing);const L2=want&&parseLink(want.link);
 if(!want||!L2||!L2.embed){if(curEmbed){pl.innerHTML='';curEmbed=null}}
 else if(curEmbed!==want.id){curEmbed=want.id;pl.innerHTML=`<iframe src="${esc(L2.embed)}" height="${L2.h}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="${esc(want.title)}"></iframe>`}
}
const unheard=()=>S.songs.filter(z=>z.by!==me&&!(z.heard||{})[me]).length;
const markHeard=id=>{const x=S.songs.find(z=>z.id===id);if(x&&x.by!==me&&!(x.heard||{})[me])W(()=>db.doc('songs/'+id).update({heard:{[me]:Date.now()}}))};
async function autofill(){const u=$('#ml').value.trim(),L=parseLink(u),h=$('#mlh');if(!u){h.textContent='In Spotify: tap ⋯ → Share → Copy link, then paste it here.';return}
 if(!L){h.textContent='Links need to start with https://';return}
 h.textContent=L.embed?(canEmbed()?'Got it — this one will play right inside the app.':'Got it.'):'Got it — this one opens in its own app.';
 const ep=L.src==='spotify'&&L.embed?`https://open.spotify.com/oembed?url=${encodeURIComponent(u)}`:L.src==='youtube'?`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(u)}`:null;
 if(!ep||B.kind!=='firebase')return;
 try{const r=await fetch(ep);if(!r.ok)return;const j=await r.json();if($('#ml').value.trim()!==u)return;
  if(j.title&&!$('#mt').value)$('#mt').value=String(j.title).slice(0,90);if(L.src==='youtube'&&j.author_name&&!$('#ma').value)$('#ma').value=String(j.author_name).replace(/ - Topic$/,'').slice(0,70);
  if(okCover(j.thumbnail_url))$('#songf').dataset.cover=j.thumbnail_url}catch(_){}}

/* ---------- letters ---------- */
const envSvg=sealed=>`<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true"><rect x="1" y="1" width="52" height="38" rx="5" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/><path d="M2 3l25 19L52 3" fill="none" stroke="var(--mute)" stroke-width="2"/>${sealed?'<circle cx="27" cy="22" r="8" fill="#c21e56"/><path d="M27 26c-4-3-4.5-5.5-2.6-6.5 1.2-.6 2 .2 2.6 1 .6-.8 1.4-1.6 2.6-1 1.9 1-.6 3.5-2.6 6.5z" fill="#ffd7e1"/>':''}</svg>`;
function rLetters(){const L=S.letters.filter(x=>lview==='in'?x.from!==me:x.from===me);
 document.querySelectorAll('#lseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv===lview));
 $('#ll').innerHTML=L.length?L.map(x=>{const unread=!x.readAt;return `<li><button data-letter="${esc(x.id)}">${envSvg(unread)}<div><b>${esc(x.title)}</b>${x.when&&OPENW[x.when]?`<span class="ow">Open when ${esc(OPENW[x.when])}</span><br>`:''}<span class="mute small">${lview==='in'?'From '+esc(Nm(x.from)):'To '+esc(nm(x.to||pid()))} · ${esc(ago(x.at))}${lview==='out'?(unread?' · Not opened yet':' · Opened '+esc(ago(x.readAt))):unread?' · New':''}</span></div></button></li>`}).join('')
 :`<li class="empty">${lview==='in'?'No letters for you yet.':'You haven’t written any letters yet.'}</li>`}
function openLetter(id){const x=S.letters.find(l=>l.id===id);if(!x)return;const pap=$('#pap');pap.className='paper lined';
 pap.innerHTML=`<h3>${esc(x.title)}</h3>${x.when&&OPENW[x.when]?`<p class="mute small">Open when ${esc(OPENW[x.when])}</p>`:''}<div class="hand body">Dear ${esc(nm(x.from===me?(x.to||pid()):me))},\n\n${esc(x.body)}\n\n— ${esc(Nm(x.from))}</div><p class="mute small">${esc(new Date(x.at).toLocaleString())}</p><div class="row"><button class="pri" data-close>Close</button>${x.from===me?`<button data-dell="${esc(x.id)}">Delete letter</button>`:''}</div>`;
 $('#ov').hidden=false;pap.querySelector('[data-close]').focus();
 if(x.from!==me&&!x.readAt)W(()=>db.doc('letters/'+x.id).update({readAt:Date.now()}))}

/* ---------- memories ---------- */
function rMem(){$('#pol').innerHTML=S.mem.length?S.mem.map(m=>`<button data-mem="${esc(m.id)}">${okImg(m.thumb)?`<img src="${m.thumb}" alt="${esc(m.caption||'Memory')}" loading="lazy">`:'<img alt="">'}<span class="hand">${esc(m.caption||'')}</span><small>${esc(m.date?pday(m.date).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'')} · ${esc(Nm(m.by))}</small></button>`).join(''):'<p class="empty" style="grid-column:1/-1">No memories yet. Add your first photo together.</p>'}
async function openMem(id){const m=S.mem.find(x=>x.id===id);if(!m)return;const pap=$('#pap');pap.className='paper';
 const draw=src=>{pap.innerHTML=`${okImg(src)?`<img src="${src}" alt="${esc(m.caption||'Memory')}">`:''}<p class="hand" style="font-size:26px;margin:14px 0 4px">${esc(m.caption||'')}</p><p class="mute small">${esc(m.date?pday(m.date).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}):'')} · added by ${esc(Nm(m.by))}</p><div class="row"><button class="pri" data-close>Close</button>${m.by===me?`<button data-mdel="${esc(m.id)}">Delete memory</button>`:''}</div>`;pap.querySelector('[data-close]').focus()};
 draw(m.thumb);$('#ov').hidden=false;
 try{const f=await db.doc('memfull/'+id).get();if(f.exists&&!$('#ov').hidden&&okImg(f.data().img))draw(f.data().img)}catch(_){}}
async function shrink(file,max,limit){const url=URL.createObjectURL(file);
 try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  let s=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),q=.82,out='';
  for(let k=0;k<10;k++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);
   if(out.length<=limit)return out;if(q>.55)q-=.1;else s*=.8}
  return null}finally{URL.revokeObjectURL(url)}}

/* ---------- games ---------- */
const L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const tttWin=b=>{for(const[a,c,d]of L3)if(b[a]!=='.'&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.includes('.')?'':'draw'};
const c4Win=b=>{for(let r=0;r<6;r++)for(let c=0;c<7;c++){const v=b[r*7+c];if(v==='.')continue;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let k=1;while(k<4){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>5||cc<0||cc>6||b[rr*7+cc]!==v)break;k++}if(k===4)return v}}return b.includes('.')?'':'draw'};
const secondId=g=>g.p1===me?pid():me;
function turnInfo(g,fm){if(!g||!g.b)return{none:true};const om=fm==='X'?'O':'Y';const mine=g.p1===me?fm:om;const who=g.turn===fm?g.p1:secondId(g);return{mine,myTurn:!g.win&&g.turn===mine,who}}
function status(g,ti,fm){if(g.win==='draw')return"It's a draw!";if(g.win){const wid=g.win===fm?g.p1:secondId(g);return wid===me?'You won!':`${Nm(wid)} won this one`}
 if(ti.myTurn)return'Your turn';return `Waiting for ${nm(ti.who)}…`}
function wordState(g){if(!g||!g.word)return null;const gs=g.g||'',w=g.word;const wrong=[...new Set(gs)].filter(c=>!w.includes(c)).length;const won=[...w].every(c=>c===' '||gs.includes(c));const lost=wrong>=6;return{wrong,won,lost,active:!won&&!lost}}
const RPSW={r:'s',p:'r',s:'p'},RPSN={r:'Rock',p:'Paper',s:'Scissors'};
const rpsIcon=k=>({r:`<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><path d="M10 30q-2-14 12-18 10-4 18 4 8 8 2 18-6 10-20 8-10-2-12-12z" fill="#9c8f99"/><path d="M18 20q6-3 10 1" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/></svg>`,
 p:`<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><rect x="12" y="6" width="28" height="38" rx="3" fill="#fff" stroke="#c9a3b0" stroke-width="2" transform="rotate(-6 26 25)"/><path d="M18 16h16M18 22h16M18 28h12" stroke="#c9a3b0" stroke-width="2" transform="rotate(-6 26 25)"/></svg>`,
 s:`<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><path d="M20 30L40 8M32 30L12 8" stroke="#83566a" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="38" r="7" fill="none" stroke="#ff4d6d" stroke-width="4"/><circle cx="36" cy="38" r="7" fill="none" stroke="#ff4d6d" stroke-width="4"/></svg>`})[k];
function badge(k){const g=S.games[k];if(!g)return'';if(k==='ttt')return turnInfo(g,'X').myTurn?'Your turn':'';if(k==='c4')return turnInfo(g,'R').myTurn?'Your turn':'';
 if(k==='wyr')return g.a&&!g.a[me]&&Object.keys(g.a).length?'Your pick':'';if(k==='word'){const w=wordState(g);return w&&w.active&&g.setter!==me?'Your guess':''}
 if(k==='rps'){const p=g.p||{};return !p[me]&&Object.keys(p).length?'Your pick':''}return''}
function rGames(){$('#gp').innerHTML=GAMES.map(([k,n,d])=>{const b=badge(k);return `<button data-game="${k}" aria-pressed="${game===k}"><b>${n}</b><span>${d}</span>${b?`<span class="yt">${b}</span>`:''}</button>`}).join('');
 if(focusIn('#wf'))return;
 const g=S.games[game],ga=$('#ga'),p=pid();
 if(game==='ttt'){if(!g||!g.b){ga.innerHTML=`<p class="gs">No game yet.</p><button class="pri" data-new="ttt">Start a game</button>`;return}
  const ti=turnInfo(g,'X');ga.innerHTML=`<p class="gs">${esc(status(g,ti,'X'))}</p><p class="mute small">${esc(Nm(g.p1))} is X · ${esc(Nm(secondId(g)))} is O</p><div class="ttt">${[...g.b].map((c,i)=>`<button data-ttt="${i}" aria-label="Square ${i+1}" ${c!=='.'||!ti.myTurn?'disabled':''} style="opacity:1;color:${c==='X'?'var(--pri)':'#ff9f43'}">${c==='.'?'':c}</button>`).join('')}</div><div class="row" style="margin-top:16px"><button data-new="ttt">New game</button></div>`;return}
 if(game==='c4'){if(!g||!g.b){ga.innerHTML=`<p class="gs">No game yet.</p><button class="pri" data-new="c4">Start a game</button>`;return}
  const ti=turnInfo(g,'R');ga.innerHTML=`<p class="gs">${esc(status(g,ti,'R'))}</p><p class="mute small">${esc(Nm(g.p1))} is pink · ${esc(Nm(secondId(g)))} is yellow. Tap a column to drop.</p><div class="c4">${[...g.b].map((c,i)=>`<button data-c4="${i%7}" aria-label="Column ${i%7+1}" class="${c!=='.'?c:''} ${i===g.last?'lst':''}" ${!ti.myTurn?'disabled':''} style="opacity:1"></button>`).join('')}</div><div class="row" style="margin-top:16px"><button data-new="c4">New game</button></div>`;return}
 if(game==='wyr'){const i=g?.i??0,q=WYR[i%WYR.length],a=g?.a||{};const both=a[me]&&p&&a[p];
  ga.innerHTML=`<p class="gs">Would you rather…</p><div class="wyr">${['a','b'].map((o,j)=>`<button data-wyr="${o}" aria-pressed="${a[me]===o}">${esc(q[j])}<small>${a[me]===o?'Your pick':''}${both&&a[p]===o?(a[me]===o?' · ':'')+esc(Nm(p))+'’s pick':''}</small></button>`).join('')}</div>
  <p class="mute" style="margin-top:14px">${both?(a[me]===a[p]?'You matched!':'You picked differently — talk about it!'):a[me]?`Waiting for ${esc(nm(p))} to pick… (their answer shows once you’ve both chosen)`:p&&a[p]?`${esc(Nm(p))} has picked. Your turn!`:'Pick one. Answers stay hidden until you’ve both chosen.'}</p><div class="row"><button data-new="wyr">Next question</button></div>`;return}
 if(game==='deck'){const d=g&&DECKS[g.d]?g.d:'deep',txt=g&&DECKS[d]?DECKS[d][g.i%DECKS[d].length]:null;
  ga.innerHTML=`<div class="seg">${Object.keys(DECKS).map(k=>`<button data-deck="${k}" aria-pressed="${k===d}">${DECKN[k]}</button>`).join('')}</div>
  <div class="qcard"><p>${txt?esc(txt):'Draw a card — you’ll both see the same one.'}</p><small>${g&&g.by?`${esc(DECKN[d]||'')} · drawn by ${esc(nm(g.by))} · ${esc(ago(g.at))}`:'Take turns answering out loud or by voice note.'}</small></div><div class="row" style="margin-top:16px"><button class="pri" data-draw="${esc(d)}">Draw a card</button></div>`;return}
 if(game==='word'){const w=wordState(g);
  const setForm=`<form id="wf" class="card" style="max-width:460px"><h3 style="margin-top:0">Pick a secret word for ${esc(nm(p))}</h3><label for="ww">Word or short phrase</label><input id="ww" maxlength="20" required autocomplete="off" pattern="[A-Za-z ]+" title="Letters and spaces only"><label for="wh">Hint (optional)</label><input id="wh" maxlength="60" placeholder="Something we did last week"><div class="row" style="margin-top:14px"><button class="pri">Start</button></div></form>`;
  if(!w){ga.innerHTML=setForm;return}
  const gs=g.g||'',mask=[...g.word].map(c=>c===' '?' ':(gs.includes(c)||!w.active||g.setter===me)?c:'_').join(' ');
  const lives=Array.from({length:6},(_,i)=>heartSvg(i<6-w.wrong?'#ff4d6d':'var(--line)',26)).join('');
  const head=w.won?(g.setter===me?`${Nm(p)} guessed it!`:'You got it!'):w.lost?(g.setter===me?`${Nm(p)} ran out of hearts`:'Out of hearts — so close'):g.setter===me?`${Nm(p)} is guessing your word`:`Guess ${nm(g.setter)}'s word`;
  ga.innerHTML=`<p class="gs">${esc(head)}</p>${g.hint?`<p class="hand">Hint: ${esc(g.hint)}</p>`:''}<div class="lives">${lives}</div><div class="mask">${esc(mask)}</div>
  ${w.active&&g.setter!==me?`<div class="kb">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button data-guess="${L}" ${gs.includes(L)?`disabled class="${g.word.includes(L)?'ok':'no'}"`:''}>${L}</button>`).join('')}</div>`:''}
  ${!w.active?`<div style="margin-top:18px">${setForm}</div>`:`<div class="row" style="margin-top:16px"><button data-new="word">Give up / new word</button></div>`}`;return}
 if(game==='rps'){const pk=g?.p||{},wins=g?.w||{},both=pk[me]&&p&&pk[p];
  let res='';if(both){res=pk[me]===pk[p]?'Tie!':RPSW[pk[me]]===pk[p]?'You win this round!':`${Nm(p)} wins this round`}
  ga.innerHTML=`<p class="gs">${both?esc(res):pk[me]?`Waiting for ${esc(nm(p))}…`:p&&pk[p]?`${esc(Nm(p))} has picked. Your move!`:'Pick your move'}</p>
  <div class="row" style="gap:24px;margin-bottom:14px"><div><div class="score">${Number(wins[me])||0}</div><span class="small mute">You</span></div><div><div class="score">${Number(wins[p])||0}</div><span class="small mute">${esc(Nm(p))}</span></div></div>
  ${both?`<div class="vs"><div>${rpsIcon(pk[me])}<br>You: ${RPSN[pk[me]]}</div><div class="mute">vs</div><div>${rpsIcon(pk[p])}<br>${esc(Nm(p))}: ${RPSN[pk[p]]||''}</div></div><div class="row"><button class="pri" data-rpsnext>Next round</button><button data-new="rps">Reset score</button></div>`
   :`<div class="rps">${['r','p','s'].map(k=>`<button data-rps="${k}" aria-pressed="${pk[me]===k}" ${pk[me]?'disabled':''}>${rpsIcon(k)}${RPSN[k]}</button>`).join('')}</div><p class="mute small" style="margin-top:12px">Your pick stays hidden until you’ve both chosen.</p>`}`}
}

/* ---------- reminders ---------- */
function rRem(){const now=Date.now(),t1=new Date().setHours(0,0,0,0)+864e5;
 const due=r=>r.due?new Date(r.due).getTime():Infinity;const lbl=r=>r.for==='both'?'Both of us':r.for===me?'For you':'For '+nm(r.for);
 const grp={Overdue:[],Today:[],Upcoming:[],Someday:[],Done:[]};
 [...S.rem].sort((a,b)=>due(a)-due(b)).forEach(r=>{const d=due(r);grp[r.done?'Done':d===Infinity?'Someday':d<now?'Overdue':d<t1?'Today':'Upcoming'].push(r)});
 const html=Object.entries(grp).filter(([,v])=>v.length).map(([k,v])=>`<p class="rg">${k}</p><ul class="clean">${v.map(r=>`<li class="${r.done?'done':''}"><input type="checkbox" data-rdone="${esc(r.id)}" ${r.done?'checked':''} aria-label="Done"><div class="t"><b>${esc(r.text)}</b><div class="small mute">${esc(lbl(r))}${r.due?` · <span class="${k==='Overdue'?'od':''}">${esc(new Date(r.due).toLocaleString(undefined,{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))}</span>`:''} · added by ${esc(nm(r.by))}</div></div><button class="x" data-rdel="${esc(r.id)}">Delete</button></li>`).join('')}</ul>`).join('');
 $('#rl').innerHTML=html||'<div class="empty">No reminders yet. Add one for either of you.</div>'}
const remCount=()=>S.rem.filter(r=>!r.done&&r.due&&new Date(r.due).getTime()<Date.now()&&(r.for==='both'||r.for===me)).length;

/* ---------- us ---------- */
function rUs(){const s=pday(S.couple.since);if(!focusIn('#since'))$('#since').value=S.couple.since||'';
 if(s){const d=Math.floor((new Date().setHours(0,0,0,0)-s)/864e5);$('#days').textContent=d>=0?d.toLocaleString():'—';$('#daysl').textContent=d>=0?`days, since ${s.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}`:'That date is in the future'}else{$('#days').textContent='—';$('#daysl').textContent='Set the day it all started'}
 const nx=S.couple.next;if(nx&&nx.date){const d=Math.round((pday(nx.date)-new Date().setHours(0,0,0,0))/864e5);$('#cd').textContent=d>0?d:d===0?'Today':'—';$('#cdl').textContent=d>0?`day${d>1?'s':''} until ${nx.title||'our date'}`:d===0?`${nx.title||'Our date'} is today`:`${nx.title||'Our last date'} has passed — plan the next one`;
  if(!focusIn('#ndt'))$('#ndt').value=nx.title||'';if(!focusIn('#ndd'))$('#ndd').value=nx.date}else{$('#cd').textContent='—';$('#cdl').textContent='Plan something to look forward to'}
 const Bk=[...S.bucket].sort((a,b)=>(a.done-b.done)||(a.at-b.at));
 $('#bl').innerHTML=Bk.length?Bk.map(b=>`<li class="${b.done?'done':''}"><input type="checkbox" data-bdone="${esc(b.id)}" ${b.done?'checked':''} aria-label="Done"><span>${esc(b.text)}</span><button class="x" data-bdel="${esc(b.id)}">Remove</button></li>`).join(''):'<li class="empty">Add things you want to do together.</li>';
 if(me&&!focusIn('#nn'))$('#nn').value=S.people[me]?.nick||'';if(me&&!focusIn('#ct'))$('#ct').value=S.people[me]?.callThem??callThem()}


/* ---------- your space (invite code, who it's for, leave) ---------- */
function rSpace(){const c=$('#spacecard');if(!c||!SPACE.id)return;c.hidden=false;
 const full=SPACE.members.length>=2;$('#scode').textContent=SPACE.code||'—';
 $('#sstat').textContent=full?'You’re both in. This space is full.':'Waiting for them to join. Send them the code or the invite link.';
 $('#sinv').hidden=full;$('#skind').value=KIND}
function rSkins(){const K=window.US_SKINS;if(!K)return;const cur=K.current(),p=pid(),ps=p&&S.people[p]?.skin;
 $('#skins').innerHTML=Object.entries(K.list).map(([k,t])=>`<button type="button" data-skin="${k}" aria-pressed="${k===cur}"><span class="sw" style="background-color:${t.sw[0]}"><i style="background:${t.sw[2]}"></i><u style="background:${t.sw[1]}"></u></span><b>${esc(t.name)}</b></button>`).join('');
 document.querySelectorAll('#skins .sw').forEach(e=>{const t=K.list[e.parentNode.dataset.skin];if(t&&t.decoUrl)e.style.backgroundImage=t.decoUrl});
 $('#skinp').innerHTML=ps&&K.list[ps]?`${esc(Nm(p))} is using <b>${esc(K.list[ps].name)}</b>.${ps!==cur?' <button type="button" class="x" data-skin="'+esc(ps)+'">Match theirs</button>':' You match!'}`:'Pick a look. Each of you can choose your own.'}
function rBadges(){const p=pid(),today=ymd(new Date());
 $('#b-today').textContent=p&&S.answers.some(a=>a.day===today&&a.who===p)&&!S.answers.some(a=>a.day===today&&a.who===me)?'1':'';
 $('#b-music').textContent=unheard()||'';
 $('#b-letters').textContent=S.letters.filter(x=>x.from!==me&&!x.readAt).length||'';
 $('#b-games').textContent=GAMES.filter(([k])=>badge(k)).length||'';$('#b-rem').textContent=remCount()||''}
function renderAll(){rSkins();rHead();rHero();rLog();rToday();rMusic();rLetters();rMem();rGames();rRem();rUs();rBadges()}

/* ---------- routing ---------- */
const TABS=['checkin','today','music','letters','memories','games','reminders','ustwo'];
function route(){const h=location.hash.slice(1),t=TABS.includes(h)?h:'checkin';TABS.forEach(x=>$('#'+x).hidden=x!==t);
 document.querySelectorAll('#tabs a').forEach(a=>a.getAttribute('href')==='#'+t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('hashchange',route);

/* ---------- actions ---------- */
async function newGame(k){if(busy[k])return;busy[k]=true;const base={p1:me,at:Date.now()};
 if(k==='ttt')await W(()=>db.doc('games/ttt').set({...base,b:'.........',turn:'X',win:''}));
 if(k==='c4')await W(()=>db.doc('games/c4').set({...base,b:'.'.repeat(42),turn:'R',win:'',last:-1}));
 if(k==='wyr'){const cur=S.games.wyr?.i??-1;let i;do{i=Math.floor(Math.random()*WYR.length)}while(i===cur);await W(()=>db.doc('games/wyr').set({i,a:{},at:Date.now()}))}
 if(k==='word')await W(()=>db.doc('games/word').set({word:'',at:Date.now()}));
 if(k==='rps')await W(()=>db.doc('games/rps').set({p:{},w:{},at:Date.now()}));
 busy[k]=false}
async function move(k,fn){const g=S.games[k];if(!g||busy[k])return;const n=fn(g);if(!n)return;busy[k]=true;await W(()=>db.doc('games/'+k).set(n));busy[k]=false}
const gset=async(k,fn)=>{if(busy[k])return;busy[k]=true;await W(fn);busy[k]=false};

document.addEventListener('click',async e=>{const t=e.target.closest('button,input[type=checkbox],a[data-heard]');if(!t)return;const d=t.dataset;
 if(d.heard){markHeard(d.heard);return}
 if(d.play){playing=playing===d.play?null:d.play;markHeard(d.play);rMusic();if(playing)$('#deck').scrollIntoView({behavior:'smooth',block:'start'});return}
 if('shuffle' in d){const P=S.songs.filter(z=>z.pin&&parseLink(z.link)?.embed);const pool=P.length?P:S.songs.filter(z=>z.pin);if(!pool.length)return;let x;do{x=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&x.id===playing);playing=x.id;markHeard(x.id);rMusic();return}
 if(d.react){const x=S.songs.find(z=>z.id===d.sid);if(!x)return;const cur=(x.react||{})[me];await W(()=>db.doc('songs/'+x.id).update({react:{[me]:cur===d.react?'':d.react}}));markHeard(x.id);return}
 if(d.pin){const x=S.songs.find(z=>z.id===d.pin);if(x)await W(()=>db.doc('songs/'+x.id).update({pin:!x.pin}));return}
 if(d.mf){mfil=d.mf;rMusic();return}
 if(d.skin){const K=window.US_SKINS;if(!K||!K.list[d.skin])return;K.apply(d.skin);skinPicked=true;rSkins();if(db&&me&&S.people[me])W(()=>db.doc('people/'+me).update({skin:d.skin}));return}
 if(d.mood){selMood=d.mood;rMoodGrid();return}
 if(d.nudge){if(await W(()=>db.doc('nudges/'+me).set({kind:d.nudge,at:Date.now()}))){toast({kiss:'Kiss sent',hug:'Hug sent',think:'They’ll know you’re thinking of them'}[d.nudge]);hearts(8)}return}
 if(d.lv){lview=d.lv;rLetters();return}
 if(d.letter){openLetter(d.letter);return}
 if(d.mem){openMem(d.mem);return}
 if('close' in d){$('#ov').hidden=true;return}
 if(d.dell||d.mdel){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tap again to delete';return}
  if(d.dell)await W(()=>db.doc('letters/'+d.dell).delete());else{await W(()=>db.doc('memories/'+d.mdel).delete());W(()=>db.doc('memfull/'+d.mdel).delete())}$('#ov').hidden=true;return}
 if('qedit' in d){$('#qme').dataset.edit=1;rToday();$('#qa')?.focus();return}
 if(d.sdel){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tap again to delete';return}if(playing===d.sdel)playing=null;await W(()=>db.doc('songs/'+d.sdel).delete());return}
 if(d.game){game=d.game;rGames();return}
 if(d.new){newGame(d.new);return}
 if(d.ttt){const i=+d.ttt;move('ttt',g=>{const ti=turnInfo(g,'X');if(!ti.myTurn||g.b[i]!=='.')return null;const b=g.b.slice(0,i)+ti.mine+g.b.slice(i+1);return{...g,b,turn:ti.mine==='X'?'O':'X',win:tttWin(b)}});return}
 if(d.c4!==undefined&&d.c4!==''){const c=+d.c4;move('c4',g=>{const ti=turnInfo(g,'R');if(!ti.myTurn)return null;let r=5;while(r>=0&&g.b[r*7+c]!=='.')r--;if(r<0)return null;const i=r*7+c,b=g.b.slice(0,i)+ti.mine+g.b.slice(i+1);return{...g,b,turn:ti.mine==='R'?'Y':'R',win:c4Win(b),last:i}});return}
 if(d.wyr){const g=S.games.wyr;gset('wyr',()=>g?db.doc('games/wyr').update({a:{[me]:d.wyr}}):db.doc('games/wyr').set({i:0,a:{[me]:d.wyr},at:Date.now()}));return}
 if(d.deck){gset('deck',()=>db.doc('games/deck').set({d:d.deck,i:Math.floor(Math.random()*DECKS[d.deck].length),by:me,at:Date.now()}));return}
 if(d.draw){const k=d.draw,g=S.games.deck;let i;do{i=Math.floor(Math.random()*DECKS[k].length)}while(g&&g.d===k&&i===g.i);gset('deck',()=>db.doc('games/deck').set({d:k,i,by:me,at:Date.now()}));return}
 if(d.guess){const g=S.games.word;if(!g||g.setter===me||(g.g||'').includes(d.guess))return;gset('word',()=>db.doc('games/word').update({g:(g.g||'')+d.guess}));return}
 if(d.rps){const g=S.games.rps;gset('rps',()=>g?db.doc('games/rps').update({p:{[me]:d.rps}}):db.doc('games/rps').set({p:{[me]:d.rps},w:{},at:Date.now()}));return}
 if('rpsnext' in d){const g=S.games.rps,p=pid();if(!g||!g.p||!g.p[me]||!g.p[p])return;const a=g.p[me],b=g.p[p],w={...(g.w||{})};
  if(a!==b){const win=RPSW[a]===b?me:p;w[win]=(Number(w[win])||0)+1}gset('rps',()=>db.doc('games/rps').set({p:{},w,at:Date.now()}));return}
 if(d.rdone){await W(()=>db.doc('reminders/'+d.rdone).update({done:t.checked}));return}
 if(d.rdel){await W(()=>db.doc('reminders/'+d.rdel).delete());return}
 if(d.bdone){await W(()=>db.doc('bucket/'+d.bdone).update({done:t.checked}));return}
 if(d.bdel){await W(()=>db.doc('bucket/'+d.bdel).delete());return}
 if(d.it){itype=d.it;document.querySelectorAll('#iseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.it===itype));return}
});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')$('#ov').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#ov').hidden=true});
$('#lvl').addEventListener('input',e=>$('#lvlv').textContent=e.target.value);
$('#saveMood').addEventListener('click',async()=>{if(!selMood){toast('Pick a mood first');return}const b=$('#saveMood');b.disabled=true;
 const m={mood:selMood,note:$('#note').value.trim(),lvl:+$('#lvl').value,at:Date.now()};
 if(await W(()=>db.doc('moods/'+me).set(m))){await W(()=>db.collection('moodlog').add({...m,who:me}));$('#note').value='';$('#moodMsg').textContent='Shared';setTimeout(()=>$('#moodMsg').textContent='',2500);scrollTo({top:0,behavior:'smooth'})}b.disabled=false});
$('#lf').addEventListener('submit',async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;
 const ok=await W(()=>db.collection('letters').add({from:me,to:pid()||'',title:$('#lt').value.trim(),body:$('#lb').value,when:$('#lw').value,at:Date.now(),readAt:0}));
 if(ok){e.target.reset();$('#lmsg').textContent='Sealed and sent';setTimeout(()=>$('#lmsg').textContent='',3000);lview='out';rLetters()}if(b)b.disabled=false});
$('#rf').addEventListener('submit',async e=>{e.preventDefault();const w=$('#rw').value,p=pid();
 const ok=await W(()=>db.collection('reminders').add({text:$('#rt').value.trim(),due:$('#rd').value||'',for:w==='both'?'both':w==='me'?me:(p||'both'),by:me,done:false,at:Date.now()}));if(ok)e.target.reset()});
$('#bf').addEventListener('submit',async e=>{e.preventDefault();if(await W(()=>db.collection('bucket').add({text:$('#bt').value.trim(),done:false,by:me,at:Date.now()})))e.target.reset()});
$('#jf').addEventListener('submit',async e=>{e.preventDefault();if(await W(()=>db.collection('jar').add({text:$('#jt').value.trim(),by:me,at:Date.now()}))){e.target.reset();$('#jmsg').textContent='In the jar';setTimeout(()=>$('#jmsg').textContent='',2500)}});
let lastSlip=null;
$('#jarPull').addEventListener('click',()=>{const n=S.jar.filter(j=>j.by!==me);if(!n.length)return;let j;do{j=n[Math.floor(Math.random()*n.length)]}while(n.length>1&&j===lastSlip);lastSlip=j;
 const s=$('#slip');s.hidden=false;s.innerHTML=`<div class="hand">${esc(j.text)}</div><div class="small mute">— ${esc(Nm(j.by))}, ${esc(ago(j.at))}</div>`;hearts(5)});
$('#ml').addEventListener('input',()=>{delete $('#songf').dataset.cover;clearTimeout(window.__af);window.__af=setTimeout(autofill,350)});
$('#songf').addEventListener('submit',async e=>{e.preventDefault();const link=$('#ml').value.trim();if(link&&!okUrl(link)){toast('Links need to start with https://');return}
 const L=parseLink(link),cover=$('#songf').dataset.cover||'';const b=e.submitter;if(b)b.disabled=true;
 const ok=await W(()=>db.collection('songs').add({title:$('#mt').value.trim(),artist:$('#ma').value.trim(),link,src:L?.src||'',cover:okCover(cover)?cover:'',tag:$('#mtag').value,note:$('#mn').value.trim(),pin:$('#mpin').checked,react:{},heard:{},by:me,at:Date.now()}));
 if(ok){e.target.reset();delete e.target.dataset.cover;$('#mlh').textContent='In Spotify: tap ⋯ → Share → Copy link, then paste it here.';$('#mmsg2').textContent='Shared';setTimeout(()=>$('#mmsg2').textContent='',2500);hearts(6);mfil='all';rMusic();$('#deck').scrollIntoView({behavior:'smooth'})}
 if(b)b.disabled=false});
$('#since').addEventListener('change',e=>W(()=>db.doc('misc/couple').set({...S.couple,since:e.target.value})));
$('#ndsave').addEventListener('click',async()=>{if(!$('#ndd').value){toast('Pick a date');return}if(await W(()=>db.doc('misc/couple').set({...S.couple,next:{title:$('#ndt').value.trim(),date:$('#ndd').value}})))toast('Date saved')});
const saveNick=async v=>{v=v.trim();if(!v)return false;return W(()=>db.doc('people/'+me).set({...(S.people[me]||{joined:Date.now(),skin:window.US_SKINS?.current()||'pink'}),nick:v}))};
$('#cf').addEventListener('submit',async e=>{e.preventDefault();if(!S.people[me]){toast('Save your own name first');return}if(await W(()=>db.doc('people/'+me).update({callThem:$('#ct').value.trim()}))){toast('Saved');renderAll()}});
$('#nf').addEventListener('submit',async e=>{e.preventDefault();if(await saveNick($('#nn').value))toast('Name saved')});
$('#hif').addEventListener('submit',async e=>{e.preventDefault();if(await saveNick($('#hin').value))$('#hi').hidden=true});
$('#spin').addEventListener('click',()=>{const pool=IDEAS.filter(([,t])=>itype==='any'||t.includes(itype));let x;do{x=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&x===curIdea);curIdea=x;$('#idea').textContent=x[0];$('#ideaAdd').disabled=false});
$('#ideaAdd').addEventListener('click',async()=>{if(!curIdea)return;if(await W(()=>db.collection('bucket').add({text:curIdea[0],done:false,by:me,at:Date.now()})))toast('Added to your bucket list')});
$('#md').value=ymd(new Date());
$('#mfile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);$('#drop').querySelector('img')?.remove();$('#dropt').hidden=true;const i=new Image();i.src=u;i.alt='Preview';$('#drop').prepend(i)});
$('#mf').addEventListener('submit',async e=>{e.preventDefault();const f=$('#mfile').files[0];if(!f){toast('Choose a photo first');return}const b=$('#msave');b.disabled=true;$('#mmsg').textContent='Preparing photo…';
 try{const full=await shrink(f,1280,220000),thumb=await shrink(f,420,60000);if(!full||!thumb){toast('That photo couldn’t be read. Try another.');return}
  const ref=db.collection('memories').doc();
  const ok=await W(async()=>{await db.doc('memfull/'+ref.id).set({img:full,by:me});await ref.set({thumb,caption:$('#mc').value.trim(),date:$('#md').value||ymd(new Date()),by:me,at:Date.now()})});
  if(ok){e.target.reset();$('#md').value=ymd(new Date());$('#drop').querySelector('img')?.remove();$('#dropt').hidden=false;toast('Memory saved')}}
 catch(err){console.warn(err);toast('That photo couldn’t be read. Try another.')}finally{b.disabled=false;$('#mmsg').textContent=''}});
document.addEventListener('submit',async e=>{const id=e.target.id;if(id!=='wf'&&id!=='qf')return;e.preventDefault();
 if(id==='wf'){const word=$('#ww').value.toUpperCase().replace(/[^A-Z ]/g,'').replace(/\s+/g,' ').trim();if(!word){toast('Letters only, please');return}
  const hint=$('#wh').value.trim();document.activeElement?.blur();gset('word',()=>db.doc('games/word').set({setter:me,word,hint,g:'',at:Date.now()}));return}
 const text=$('#qa').value.trim();if(!text)return;const day=ymd(new Date());
 if(await W(()=>db.doc(`answers/${day}_${me}`).set({day,who:me,text,at:Date.now()}))){delete $('#qme').dataset.edit;document.activeElement?.blur();rToday()}});

/* due reminders + clock */
const toasted=new Set();
setInterval(()=>{const now=Date.now();S.rem.forEach(r=>{if(r.done||!r.due||toasted.has(r.id))return;const d=new Date(r.due).getTime();if(d<=now&&now-d<120000&&(r.for==='both'||r.for===me)){toasted.add(r.id);toast('Reminder: '+r.text);hearts(6);notify('Reminder',r.text)}});rHead();rHero();rRem();rBadges()},30000);

/* ---------- data subscriptions (same for both backends) ---------- */
function start(){
 const lt=setTimeout(()=>banner('Can’t reach your saved stuff yet — check your connection.'),10000);
 const sub=(q,fn)=>q.onSnapshot(fn,err=>{console.warn(err);clearTimeout(lt);if(err?.code==='revoked')banner('This page’s access changed. Reload to continue.');else if(err?.code==='invalid_argument')banner('This account can’t open the shared data. Check the sign-in and the database rules.')});
 const list=s=>s.docs.map(x=>({...x.data(),id:x.id}));
 sub(db.collection('people'),s=>{S.people={};s.docs.forEach(x=>S.people[x.id]=x.data());{const K=window.US_SKINS,mk=S.people[me]?.skin;if(K&&mk&&K.list[mk]&&!skinPicked&&mk!==K.current())K.apply(mk)}if(!s.metadata.fromCache){clearTimeout(lt);if(!ro)banner('');if(!S.people[me]&&!ro&&!greeted){greeted=true;$('#hi').hidden=false;$('#hin').focus()}}renderAll()});
 sub(db.collection('moods'),s=>{const p=pid(),prev=p&&S.moods[p]?.at;S.moods={};s.docs.forEach(x=>S.moods[x.id]=x.data());
  if(!moodInit&&S.moods[me]){moodInit=true;selMood=S.moods[me].mood;rMoodGrid()}const n=p&&S.moods[p];if(prev&&n&&n.at>prev)notify(`${Nm(p)} is feeling ${(MOOD[n.mood]||MOOD.none).l.toLowerCase()}`,n.note||'Open Us Two to see');rHero()});
 sub(db.collection('moodlog').orderBy('at','desc').limit(40),s=>{S.log=list(s);rLog()});
 sub(db.collection('letters').orderBy('at','desc').limit(300),s=>{S.letters=list(s);fresh('letters',S.letters).filter(x=>x.from!==me).forEach(x=>notify(`New letter from ${Nm(x.from)}`,x.title));rLetters();rBadges()});
 sub(db.collection('reminders'),s=>{S.rem=list(s);rRem();rBadges()});
 sub(db.collection('bucket'),s=>{S.bucket=list(s);rUs()});
 sub(db.collection('games'),s=>{S.games={};s.docs.forEach(x=>S.games[x.id]=x.data());rGames();rBadges()});
 sub(db.doc('misc/couple'),x=>{S.couple=x.exists?{...x.data()}:{};rHead();rUs()});
 sub(db.collection('answers').orderBy('at','desc').limit(60),s=>{S.answers=list(s);fresh('answers',S.answers).filter(a=>a.who!==me).forEach(a=>notify(`${Nm(a.who)} answered today’s question`,'Answer yours to see it'));rToday();rBadges()});
 sub(db.collection('jar').orderBy('at','desc').limit(500),s=>{S.jar=list(s);fresh('jar',S.jar).filter(j=>j.by!==me).forEach(j=>notify(`${Nm(j.by)} dropped a note in the ${JARN.toLowerCase()}`,'Pull it out on the Today tab'));rToday()});
 sub(db.collection('songs').orderBy('at','desc').limit(300),s=>{S.songs=list(s);fresh('songs',S.songs).filter(x=>x.by!==me).forEach(x=>notify(`${Nm(x.by)} shared a song`,x.title+(x.artist?' — '+x.artist:'')));rToday();rMusic();rBadges()});
 sub(db.collection('memories').orderBy('at','desc').limit(120),s=>{S.mem=list(s);fresh('mem',S.mem).filter(x=>x.by!==me).forEach(x=>notify(`${Nm(x.by)} added a memory`,x.caption||'New photo'));rMem()});
 let seenN=0;try{seenN=+localStorage.getItem('ust-nudge')||0}catch(_){}
 sub(db.collection('nudges'),s=>{S.nudges={};s.docs.forEach(x=>S.nudges[x.id]=x.data());const p=pid(),n=p&&S.nudges[p];
  if(n&&n.at>seenN){if(seenN&&Date.now()-n.at<6e5){const w=({kiss:'sent you a kiss',hug:'sent you a hug',think:'is thinking of you'})[n.kind]||'poked you';hearts(14);toast(`${Nm(p)} ${w}`);notify(`${Nm(p)} ${w}`,'')}seenN=n.at;try{localStorage.setItem('ust-nudge',String(seenN))}catch(_){}}rHead()});
}

/* ---------- backend: Claude artifact ---------- */
async function bootClaude(){B.kind='claude';
 const [d,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);db=d;
 if(!db){banner('Sign in to Claude to save and see each other’s updates.');return}
 me=u?await u.id():null;if(!me){banner('Sign in to Claude to save and see each other’s updates.');db=null;return}
 const cw=u?await u.can('data.write'):null;if(cw===false){ro=true;banner('You can see this page but can’t add to it yet. Ask for Editor access.')}
 start()}

/* ---------- backend: Firebase (GitHub Pages) ---------- */
async function bootFirebase(){B.kind='firebase';$('#rnote').textContent='Reminders pop up when they’re due while the app is open. Turn on notifications in the Us tab to hear about them in the background.';
 const cfg=window.US_CONFIG;
 if(!cfg||!cfg.firebase||!cfg.firebase.apiKey||/PASTE/.test(cfg.firebase.apiKey)){banner('Almost there: add your Firebase settings to config.js (see README.md).');return}
 const V='12.19.0',U0=`https://www.gstatic.com/firebasejs/${V}/`;let A,F,U;
 try{[A,F,U]=await Promise.all([import(U0+'firebase-app.js'),import(U0+'firebase-firestore.js'),import(U0+'firebase-auth.js')])}catch(e){console.warn(e);banner('Couldn’t load — check your internet connection and reload.');return}
 const app=A.initializeApp(cfg.firebase);
 let fdb;try{fdb=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch(_){fdb=F.getFirestore(app)}
 const auth=U.getAuth(app);
 const allowed=[]; // anyone can sign up; spaces keep each pair's data apart
 const code=e=>({'permission-denied':'invalid_argument','unauthenticated':'invalid_argument','resource-exhausted':'quota_exceeded','invalid-argument':'invalid_argument'})[e?.code]||'unavailable';
 const fail=e=>{throw{code:code(e),message:e?.message}};
 // Firestore keeps writes locally while offline; don't block the UI waiting for the server.
 const soft=p=>{p.catch(e=>console.warn(e));return Promise.race([p.catch(fail),new Promise(r=>setTimeout(r,4000))])};
 const snap=d=>({id:d.id,exists:d.exists(),data:()=>d.exists()?d.data():undefined,metadata:d.metadata});
 const qs=s=>({docs:s.docs.map(snap),size:s.size,empty:s.empty,metadata:s.metadata});
 const Q=q=>({where:(f,o,v)=>Q(F.query(q,F.where(f,o,v))),orderBy:(f,dr='asc')=>Q(F.query(q,F.orderBy(f,dr))),limit:n=>Q(F.query(q,F.limit(n))),
  get:async()=>qs(await F.getDocs(q)),onSnapshot:(n,er)=>F.onSnapshot(q,s=>n(qs(s)),e=>er&&er({code:code(e),message:e.message}))});
 const D=r=>({id:r.id,path:r.path,get:async()=>snap(await F.getDoc(r)),set:d=>soft(F.setDoc(r,d)),update:d=>soft(F.setDoc(r,d,{merge:true})),delete:()=>soft(F.deleteDoc(r)),
  onSnapshot:(n,er)=>F.onSnapshot(r,s=>n(snap(s)),e=>er&&er({code:code(e),message:e.message})),collection:p=>C(r.path+'/'+p)});
 const C=p=>{const c=F.collection(fdb,p);return{...Q(c),path:p,doc:id=>D(id?F.doc(c,id):F.doc(c)),add:async d=>{const r=F.doc(c);await soft(F.setDoc(r,d));return D(r)}}};
 const wrap={doc:p=>D(F.doc(fdb,p)),collection:C};

 /* ---------- spaces: each pair gets its own space, joined with an invite code ---------- */
 const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
 const genCode=()=>{const a=new Uint32Array(6);crypto.getRandomValues(a);return [...a].map(n=>ABC[n%ABC.length]).join('')};
 const inviteLink=c=>location.origin+location.pathname+'?join='+c;
 const pmsg=t=>$('#pMsg').textContent=t||'';
 const pview=v=>{['pStart','pDone'].forEach(id=>$('#'+id).hidden=id!==v)};
 function showCode(c){$('#pCode').textContent=c;$('#pLink').textContent=inviteLink(c)}
 async function shareInvite(c){const url=inviteLink(c),text=`Join me on Us Two. Open this link and sign in, or enter the code ${c}`;
  if(navigator.share){try{await navigator.share({title:'Us Two',text,url});return}catch(_){}}
  try{await navigator.clipboard.writeText(`${text}: ${url}`);toast('Invite link copied')}catch(_){toast('Copy this code: '+c)}}
 B.shareInvite=()=>SPACE.code&&shareInvite(SPACE.code);
 function pairFlow(uid){return new Promise(resolve=>{
  const ov=$('#pair');ov.hidden=false;pview('pStart');
  const jc=(new URLSearchParams(location.search).get('join')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
  if(jc){$('#pjc').value=jc;$('#pjc').focus()}
  let made=null;
  $('#pCreate').onclick=async()=>{pmsg('');const kind=document.querySelector('input[name=pk]:checked')?.value==='friends'?'friends':'couple';const b=$('#pCreate');b.disabled=true;
   for(let t=0;t<4;t++){const code=genCode(),sref=F.doc(F.collection(fdb,'spaces')),bt=F.writeBatch(fdb),at=Date.now();
    bt.set(sref,{members:[uid],code,kind,by:uid,at});bt.set(F.doc(fdb,'invites/'+code),{space:sref.id,by:uid,at});bt.set(F.doc(fdb,'users/'+uid),{space:sref.id});
    try{await bt.commit();made=sref.id;showCode(code);pview('pDone');b.disabled=false;$('#pShare').onclick=()=>shareInvite(code);return}catch(e){console.warn(e);if(e?.code!=='permission-denied')break}}
   b.disabled=false;pmsg('Couldn’t create your space. Check your connection and try again.')};
  $('#pOpen').onclick=()=>{if(!made)return;ov.hidden=true;resolve(made)};
  $('#pJoin').onsubmit=async e=>{e.preventDefault();pmsg('');const code=$('#pjc').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
   if(code.length!==6){pmsg('Invite codes have 6 letters and numbers.');return}
   const b=e.submitter;if(b)b.disabled=true;
   try{const iv=await F.getDoc(F.doc(fdb,'invites/'+code));if(!iv.exists()){pmsg('No space has that code. Check it and try again.');if(b)b.disabled=false;return}
    const sid=iv.data().space,bt=F.writeBatch(fdb);
    bt.update(F.doc(fdb,'spaces/'+sid),{members:F.arrayUnion(uid)});bt.set(F.doc(fdb,'users/'+uid),{space:sid});await bt.commit();
    history.replaceState(null,'',location.pathname+location.hash);ov.hidden=true;resolve(sid)}
   catch(er){console.warn(er);pmsg(er?.code==='permission-denied'?'That space already has two people in it. Ask them for a fresh code, or start your own space.':'Couldn’t join. Check your connection and try again.');if(b)b.disabled=false}};
 })}
 async function enterSpace(uid){let sid=null;
  try{const us=await F.getDoc(F.doc(fdb,'users/'+uid));sid=us.exists()?us.data().space||null:null}catch(e){console.warn(e)}
  let sp=null;if(sid){try{sp=await F.getDoc(F.doc(fdb,'spaces/'+sid));if(!sp.exists()||!(sp.data().members||[]).includes(uid))sid=null}catch(e){console.warn(e);sid=null}}
  if(!sid){sid=await pairFlow(uid);sp=await F.getDoc(F.doc(fdb,'spaces/'+sid))}
  else if(new URLSearchParams(location.search).get('join')){history.replaceState(null,'',location.pathname+location.hash);toast('You’re already in a space. Leave it in the Us tab before joining another.')}
  const d=sp.data()||{};SPACE.id=sid;SPACE.code=d.code||'';SPACE.members=d.members||[];applyKind(d.kind);
  const base='spaces/'+sid+'/';db={doc:p=>wrap.doc(base+p),collection:p=>wrap.collection(base+p)};
  F.onSnapshot(F.doc(fdb,'spaces/'+sid),s=>{if(!s.exists())return;const x=s.data();SPACE.code=x.code||'';SPACE.members=x.members||[];if(!x.members?.includes(uid)){location.reload();return}if(x.kind!==KIND)applyKind(x.kind);rSpace();rHero()},e=>console.warn(e));
  B.setKind=k=>W(()=>F.updateDoc(F.doc(fdb,'spaces/'+sid),{kind:k==='friends'?'friends':'couple'}));
  B.leave=async()=>{const bt=F.writeBatch(fdb);bt.update(F.doc(fdb,'spaces/'+sid),{members:F.arrayRemove(uid)});bt.delete(F.doc(fdb,'users/'+uid));bt.delete(F.doc(fdb,base+'people/'+uid));
   try{await bt.commit();location.reload()}catch(e){console.warn(e);toast('Couldn’t leave. Check your connection and try again.')}};
  rSpace();start()}
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 const gate=$('#gate'),msg=t=>$('#gMsg').textContent=t||'';
 const friendly=e=>({'auth/invalid-credential':'Wrong email or password.','auth/wrong-password':'Wrong email or password.','auth/user-not-found':'No account with that email yet — tap Create account.','auth/email-already-in-use':'That email already has an account — tap Sign in.','auth/weak-password':'Use at least 6 characters.','auth/invalid-email':'That email doesn’t look right.','auth/unauthorized-domain':'This web address isn’t allowed yet. In Firebase: Authentication → Settings → Authorized domains → add it.','auth/operation-not-allowed':'Turn on this sign-in method in Firebase (Authentication → Sign-in method).','auth/popup-closed-by-user':'Sign-in was closed before finishing.','auth/network-request-failed':'No internet connection.','auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups for this site, or use email below.','auth/web-storage-unsupported':'This browser is blocking storage. Open the link in Chrome, or turn off private/incognito mode.','auth/operation-not-supported-in-this-environment':'Google sign-in doesn’t work in this browser. Use email below, or open the link in Chrome.','auth/disallowed-useragent':'Google sign-in doesn’t work inside this app. Open the link in Chrome, or use email below.','auth/internal-error':'Sign-in hit a problem. Check your connection and try again, or use email.','auth/too-many-requests':'Too many tries. Wait a minute and try again.'})[e?.code]||('Something went wrong ('+(e?.code||e?.message||'unknown')+'). Try again, or use email.');
 if(IN_APP){$('#inapp').hidden=false;$('#gG').hidden=true;$('#ghint').hidden=true;const u=location.href.replace(/^https?:\/\//,'');$('#inappgo').href=/Android/i.test(navigator.userAgent)?`intent://${u}#Intent;scheme=https;package=com.android.chrome;end`:location.href}
 const showGate=(t,out)=>{gate.hidden=false;$('#gtxt').textContent=t||'Sign in to open your shared space.';$('#gin').hidden=!!out;$('#gOut').hidden=!out};
 $('#gG').onclick=async()=>{msg('');const pr=new U.GoogleAuthProvider();try{await U.signInWithPopup(auth,pr)}catch(e){if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){try{await U.signInWithRedirect(auth,pr)}catch(e2){msg(friendly(e2))}}else msg(friendly(e))}};
 $('#gE').onsubmit=async e=>{e.preventDefault();msg('');const mode=e.submitter?.dataset.mode||'in',em=$('#ge').value.trim(),pw=$('#gp').value;
  if(allowed.length&&!allowed.includes(em.toLowerCase())){msg('That email isn’t on the guest list for this space.');return}
  try{mode==='up'?await U.createUserWithEmailAndPassword(auth,em,pw):await U.signInWithEmailAndPassword(auth,em,pw)}catch(er){msg(friendly(er))}};
 $('#gF').onclick=async()=>{const em=$('#ge').value.trim();if(!em){msg('Type your email first, then tap Forgot password.');return}try{await U.sendPasswordResetEmail(auth,em);msg('Check your email for a reset link.')}catch(er){msg(friendly(er))}};
 B.signOut=()=>U.signOut(auth).then(()=>location.reload());$('#gOut').onclick=B.signOut;$('#signout').onclick=B.signOut;
 $('#notif').onclick=async()=>{if(!('Notification'in window)){toast('This browser doesn’t support notifications. Try adding the app to your home screen first.');return}const r=await Notification.requestPermission();toast(r==='granted'?'Notifications on for this device':'Notifications are blocked — allow them in your browser settings.');rAcct()};
 const rAcct=()=>{$('#acct').hidden=false;$('#acctwho').textContent='Signed in as '+B.email;const nb=$('#notif');if('Notification'in window&&Notification.permission==='granted'){nb.textContent='Notifications are on';nb.disabled=true}};
 U.onAuthStateChanged(auth,u=>{if(!u){showGate();return}
  const em=(u.email||'').toLowerCase();if(allowed.length&&!allowed.includes(em)){showGate(`${u.email||'This account'} isn’t on the guest list for this space.`,true);return}
  gate.hidden=true;if(started)return;started=true;B.email=u.email||'';me=u.uid;rAcct();enterSpace(u.uid)});
}

/* boot */
rMoodGrid();route();renderAll();
(async()=>{const isClaude=()=>window.claude&&typeof window.claude.use==='function';
 const cfg=window.US_CONFIG,ready=cfg&&cfg.firebase&&cfg.firebase.apiKey&&!/PASTE/.test(cfg.firebase.apiKey);
 // Inside Claude the runtime can appear a moment after load; only wait when no Firebase settings exist.
 for(let i=0;i<8&&!isClaude()&&!ready;i++)await new Promise(r=>setTimeout(r,200));
 isClaude()?bootClaude():bootFirebase()})();
/* space controls in the Us tab */
$('#sinv')?.addEventListener('click',()=>B.shareInvite&&B.shareInvite());
$('#skind')?.addEventListener('change',e=>B.setKind&&B.setKind(e.target.value));
$('#sleave')?.addEventListener('click',e=>{const b=e.currentTarget;if(!B.leave)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to leave';setTimeout(()=>{delete b.dataset.sure;b.textContent='Leave this space'},4000);return}B.leave()});
}
