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
const MOOD={};MOODS.forEach(([k,l,c,e,m,x])=>MOOD[k]={k,l,c,e,m,x});MOOD.none={k:'none',l:'No check-in yet',c:'#e3cfd6',e:'dot',m:'flat'};MOOD.nomood={k:'nomood',l:'No mood today',c:'#c9d3e6',e:'sad',m:'frown',x:'tear'};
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
 rMoodGrid();if(typeof rWheel==='function')rWheel();if(started)renderAll()}
const waitText=()=>SPACE.code?`Not here yet. Your invite code is ${SPACE.code}`:'Not here yet';

/* ---------- state ---------- */
let newShown=false,skinPicked=false,db=null,me=null,ro=false,selMood=null,lview='in',game='ttt',moodInit=false,greeted=false,itype='any',curIdea=null,started=false;
const S={people:{},moods:{},log:[],letters:[],rem:[],games:{},nudges:{},couple:{},bucket:[],answers:[],jar:[],mem:[],songs:[],plans:[],dreams:[],visits:{},visitsLoaded:false,wheel:null};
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
function card(id,isMe){const m0=id?S.moods[id]:null,stale=!!(id&&S.people[id]&&(!m0||m0.at<todayStart()));const m=stale?null:m0,md=stale?MOOD.nomood:(MOOD[m?.mood]||MOOD.none);const lv=Math.max(0,Math.min(5,Number(m?.lvl)||0));
 const lbl=stale?(isMe?'You haven’t shared today':`${Nm(id)} hasn’t shared today`):md.l;
 const pt=stale?(m0?`Last: ${(MOOD[m0.mood]||MOOD.none).l.toLowerCase()} · ${ago(m0.at)}`:(isMe?'Tap a mood below':'No moods yet')):m?ago(m.at):id?'Tap a mood below':waitText();
 return `<div class="pc${stale?' stale':''}">${face(md.k)}<div class="pn">${esc(isMe&&!id?'You':Nm(id))}${isMe?' <span class="mute small">(you)</span>':''}</div>
 <div class="pm">${esc(lbl)}</div>${lv?`<div class="lvl" aria-label="${lv} of 5">${'●'.repeat(lv)}${'○'.repeat(5-lv)}</div>`:''}
 ${m?.note?`<p class="hand">“${esc(m.note)}”</p>`:''}<div class="pt">${esc(pt)}</div>${stale&&isMe?'<a class="sharebtn" href="#checkin">Share my mood</a>':''}</div>`}
function rHero(){$('#duo').innerHTML=card(me,true)+`<div class="beat">${heartSvg('#ff4d6d','100%','style="width:100%;height:auto"')}</div>`+card(pid(),false)}

/* ---------- mood ---------- */
function rMoodGrid(){$('#mg').innerHTML=MOODS.filter(okMood).map(([k,l])=>`<button type="button" data-mood="${k}" aria-pressed="${selMood===k}">${face(k)}${esc(l)}</button>`).join('')}
function rLog(){const l=S.log;$('#log').innerHTML=l.length?l.slice(0,20).map(x=>`<li>${face(x.mood)}<div><b>${esc(Nm(x.who))}</b> felt <b>${esc((MOOD[x.mood]||MOOD.none).l.toLowerCase())}</b> <span class="mute small">· ${esc(ago(x.at))}</span>${x.note?`<div class="hand">“${esc(x.note)}”</div>`:''}</div></li>`).join(''):'<li class="empty">No check-ins yet. Be the first.</li>';
 const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-6+i);return d});
 const last=(who,d)=>{const a=d.getTime(),b=a+864e5;return S.log.find(x=>x.who===who&&x.at>=a&&x.at<b)};
 const t0=todayStart(),row=who=>{const j=who&&S.people[who]?.joined?new Date(S.people[who].joined).setHours(0,0,0,0):Infinity;return `<div class="who">${esc(Nm(who))}</div>`+days.map(d=>{const x=who&&last(who,d);return x?`<div title="${esc((MOOD[x.mood]||MOOD.none).l)}">${face(x.mood)}</div>`:who&&d.getTime()<t0&&d.getTime()>=j?`<div class="miss" title="No mood shared">${face('nomood')}</div>`:'<div class="blank"></div>'}).join('')};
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
 $('#ll').innerHTML=L.length?L.map(x=>{const unread=!x.readAt;return `<li><button data-letter="${esc(x.id)}">${envSvg(unread)}<div><b>${esc(x.title)}</b>${x.voice?`<span class="vtag">${micSvg} Voice note</span>`:''}${x.when&&OPENW[x.when]?`<span class="ow">Open when ${esc(OPENW[x.when])}</span><br>`:''}<span class="mute small">${lview==='in'?'From '+esc(Nm(x.from)):'To '+esc(nm(x.to||pid()))} · ${esc(ago(x.at))}${lview==='out'?(unread?' · Not opened yet':' · Opened '+esc(ago(x.readAt))):unread?' · New':''}</span></div></button></li>`}).join('')
 :`<li class="empty">${lview==='in'?'No letters for you yet.':'You haven’t written any letters yet.'}</li>`}
function openLetter(id){const x=S.letters.find(l=>l.id===id);if(!x)return;const pap=$('#pap');pap.className='paper lined';
 pap.innerHTML=`<h3>${esc(x.title)}</h3>${x.when&&OPENW[x.when]?`<p class="mute small">Open when ${esc(OPENW[x.when])}</p>`:''}<div class="hand body">Dear ${esc(nm(x.from===me?(x.to||pid()):me))},\n\n${esc(x.body)}\n\n— ${esc(Nm(x.from))}</div>${x.voice?'<div class="vplay" id="vplay"><p class="small mute">Loading voice note…</p></div>':''}<p class="mute small">${esc(new Date(x.at).toLocaleString())}</p><div class="row"><button class="pri" data-close>Close</button>${x.from===me?`<button data-dell="${esc(x.id)}">Delete letter</button>`:''}</div>`;
 $('#ov').hidden=false;pap.querySelector('[data-close]').focus();if(x.voice)loadVoice(x.id);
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
function badge(k){const g=S.games[k];if(!g)return'';if(NEWG.has(k))return badge2(k,g);if(k==='ttt')return turnInfo(g,'X').myTurn?'Your turn':'';if(k==='c4')return turnInfo(g,'R').myTurn?'Your turn':'';
 if(k==='wyr')return g.a&&!g.a[me]&&Object.keys(g.a).length?'Your pick':'';if(k==='word'){const w=wordState(g);return w&&w.active&&g.setter!==me?'Your guess':''}
 if(k==='rps'){const p=g.p||{};return !p[me]&&Object.keys(p).length?'Your pick':''}return''}
function rGames(){$('#gp').innerHTML=GAMES.map(([k,n,d])=>{const b=badge(k);return `<button data-game="${k}" aria-pressed="${game===k}"><b>${n}</b><span>${d}</span>${b?`<span class="yt">${b}</span>`:''}</button>`}).join('');
 if(focusIn('#wf,#tf,#sf'))return;
 const g=S.games[game],ga=$('#ga'),p=pid();
 if(rGames2(g,ga,p))return;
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
 const nx=nextPlan()||(S.couple.next&&S.couple.next.date&&pday(S.couple.next.date)>=todayStart()?S.couple.next:null);if(nx&&nx.date){const d=Math.round((pday(nx.date)-todayStart())/864e5);$('#cd').textContent=d>0?d:'Today';$('#cdl').textContent=d>0?`day${d>1?'s':''} until ${nx.title||'our '+DATEW()}`:`${nx.title||'Our '+DATEW()} is today`}else{$('#cd').textContent='—';$('#cdl').textContent=`Nothing planned yet. Plan a ${DATEW()} in the Dates tab.`}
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
 $('#b-games').textContent=GAMES.filter(([k])=>badge(k)).length||'';$('#b-dates').textContent=S.plans.filter(x=>x.st!=='skipped'&&!planDone(x)&&Math.round((pday(x.date)-todayStart())/864e5)<=1).length||'';$('#b-rem').textContent=remCount()||''}
function renderAll(){rSkins();rHead();rHero();rLog();rToday();rMusic();rLetters();rMem();rGames();rRem();rUs();rBadges();rDates();rDreams();rStickers();rWheelLast()}

/* ---------- routing ---------- */
const TABS=['checkin','today','music','letters','memories','games','dates','dreams','reminders','ustwo'];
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
 if(NEWG.has(k))await newGame2(k);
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
 if('close' in d){closeOv();return}
 if(d.dell||d.mdel){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tap again to delete';return}
  if(d.dell){const lv=S.letters.find(z=>z.id===d.dell);await W(()=>db.doc('letters/'+d.dell).delete());if(lv?.voice)W(()=>db.doc('voices/'+d.dell).delete())}else{await W(()=>db.doc('memories/'+d.mdel).delete());W(()=>db.doc('memfull/'+d.mdel).delete())}closeOv();return}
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
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeOv()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden)closeOv()});
$('#lvl').addEventListener('input',e=>$('#lvlv').textContent=e.target.value);
$('#saveMood').addEventListener('click',async()=>{if(!selMood){toast('Pick a mood first');return}const b=$('#saveMood');b.disabled=true;
 const m={mood:selMood,note:$('#note').value.trim(),lvl:+$('#lvl').value,at:Date.now()};
 if(await W(()=>db.doc('moods/'+me).set(m))){await W(()=>db.collection('moodlog').add({...m,who:me}));$('#note').value='';$('#moodMsg').textContent='Shared';setTimeout(()=>$('#moodMsg').textContent='',2500);scrollTo({top:0,behavior:'smooth'})}b.disabled=false});
$('#lf').addEventListener('submit',async e=>{e.preventDefault();if(vrec&&vrec.state==='recording'){toast('Stop the recording first');return}const b=e.submitter;if(b)b.disabled=true;
 let vdata='';if(vblob){try{vdata=await blobURL(vblob)}catch(_){}if(!okAudio(vdata)){toast('That voice note is too long or couldn’t be saved. Try a shorter one.');if(b)b.disabled=false;return}}
 const ref=db.collection('letters').doc(),dur=Math.round(vdur);
 const ok=await W(async()=>{if(vdata)await db.doc('voices/'+ref.id).set({data:vdata,dur,by:me,at:Date.now()});await ref.set({from:me,to:pid()||'',title:$('#lt').value.trim(),body:$('#lb').value,when:$('#lw').value,at:Date.now(),readAt:0,voice:vdata?Math.max(1,dur):0})});
 if(ok){e.target.reset();vclear();$('#lmsg').textContent='Sealed and sent';setTimeout(()=>$('#lmsg').textContent='',3000);lview='out';rLetters()}if(b)b.disabled=false});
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
const saveNick=async v=>{v=v.trim();if(!v)return false;try{localStorage.setItem('ust-nick',v)}catch(_){}return W(()=>db.doc('people/'+me).set({...(S.people[me]||{joined:Date.now(),skin:window.US_SKINS?.current()||'pink'}),nick:v}))};
$('#cf').addEventListener('submit',async e=>{e.preventDefault();if(!S.people[me]){toast('Save your own name first');return}if(await W(()=>db.doc('people/'+me).update({callThem:$('#ct').value.trim()}))){toast('Saved');renderAll()}});
$('#nf').addEventListener('submit',async e=>{e.preventDefault();if(await saveNick($('#nn').value))toast('Name saved')});
$('#hif').addEventListener('submit',async e=>{e.preventDefault();if(await saveNick($('#hin').value)){$('#hi').hidden=true;try{localStorage.setItem('ust-new',VER)}catch(_){}setTimeout(()=>{checkVisit();flushOv()},300)}});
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
setInterval(()=>{const now=Date.now();S.rem.forEach(r=>{if(r.done||!r.due||toasted.has(r.id))return;const d=new Date(r.due).getTime();if(d<=now&&now-d<120000&&(r.for==='both'||r.for===me)){toasted.add(r.id);toast('Reminder: '+r.text);hearts(6);notify('Reminder',r.text)}});rHead();rHero();rRem();rBadges();rDates()},30000);

/* ---------- data subscriptions (same for both backends) ---------- */
function start(){
 const lt=setTimeout(()=>banner('Can’t reach your saved stuff yet — check your connection.'),10000);
 const sub=(q,fn)=>q.onSnapshot(fn,err=>{console.warn(err);clearTimeout(lt);if(err?.code==='revoked')banner('This page’s access changed. Reload to continue.');else if(err?.code==='invalid_argument')banner('This account can’t open the shared data. Check the sign-in and the database rules.')});
 const list=s=>s.docs.map(x=>({...x.data(),id:x.id}));
 sub(db.collection('people'),s=>{S.people={};s.docs.forEach(x=>S.people[x.id]=x.data());{const K=window.US_SKINS,mk=S.people[me]?.skin;if(K&&mk&&K.list[mk]&&!skinPicked&&mk!==K.current())K.apply(mk)}if(!s.metadata.fromCache){clearTimeout(lt);if(!ro)banner('');if(!S.people[me]&&!ro&&!greeted){greeted=true;$('#hi').hidden=false;try{const ln=localStorage.getItem('ust-nick');if(ln&&!$('#hin').value)$('#hin').value=ln}catch(_){}$('#hin').focus()}if(S.people[me]){checkVisit();if(!newShown){newShown=true;showNew(false)}}}renderAll()});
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
 sub(db.collection('plans').orderBy('at','desc').limit(300),s=>{S.plans=list(s);fresh('plans',S.plans).filter(x=>x.by!==me).forEach(x=>notify(`${Nm(x.by)} planned a ${DATEW()}`,x.title+' · '+x.date));rDates();rUs();rBadges()});
 sub(db.collection('dreams').orderBy('at','desc').limit(300),s=>{S.dreams=list(s);fresh('dreams',S.dreams).filter(x=>x.by!==me).forEach(x=>notify(`${Nm(x.by)} added a daydream`,x.text));rDreams()});
 sub(db.collection('visits'),s=>{S.visits={};s.docs.forEach(x=>S.visits[x.id]=x.data());if(!s.metadata.fromCache){S.visitsLoaded=true;checkVisit()}rStickers()});
 sub(db.doc('misc/wheel'),x=>{const prev=S.wheel;S.wheel=x.exists?x.data():null;const w=S.wheel;if(prev&&w&&w.at!==prev.at&&w.by!==me){toast(`${Nm(w.by)} spun the wheel: ${w.label}`);notify(`${Nm(w.by)} spun the wheel`,w.full||w.label);wcur=[w.label,w.full];showWheelResult(wcur,false)}rWheelLast()});
 sub(db.collection('nudges'),s=>{S.nudges={};s.docs.forEach(x=>S.nudges[x.id]=x.data());const p=pid(),n=p&&S.nudges[p];
  if(n&&n.at>seenN){if(seenN&&Date.now()-n.at<6e5){const w=({kiss:'sent you a kiss',hug:'sent you a hug',think:'is thinking of you'})[n.kind]||'poked you';hearts(14);toast(`${Nm(p)} ${w}`);notify(`${Nm(p)} ${w}`,'')}seenN=n.at;try{localStorage.setItem('ust-nudge',String(seenN))}catch(_){}}rHead()});
}

/* ---------- backend: Claude artifact ---------- */
async function bootClaude(){B.kind='claude';
 const CB=window.US_DEMO||window.claude;const [d,u]=await Promise.all([CB.use('db'),CB.use('user')]);db=d;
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
 function pairFlow(uid,opt={}){return new Promise(resolve=>{
  const ov=$('#pair');ov.hidden=false;pview('pStart');$('#pCancel').hidden=!opt.cancel;$('#pCancel').onclick=()=>{ov.hidden=true;history.replaceState(null,'',location.pathname+location.hash);resolve(null);flushOv()};$('#pTitle').textContent=opt.cancel?'Add another space':'Set up your space';
  const jc=(new URLSearchParams(location.search).get('join')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
  if(jc){$('#pjc').value=jc;$('#pjc').focus()}
  let made=null;
  $('#pCreate').onclick=async()=>{pmsg('');const kind=document.querySelector('input[name=pk]:checked')?.value==='friends'?'friends':'couple';const b=$('#pCreate');b.disabled=true;
   for(let t=0;t<4;t++){const code=genCode(),sref=F.doc(F.collection(fdb,'spaces')),bt=F.writeBatch(fdb),at=Date.now();
    bt.set(sref,{members:[uid],code,kind,by:uid,at});bt.set(F.doc(fdb,'invites/'+code),{space:sref.id,by:uid,at});bt.set(F.doc(fdb,'users/'+uid),{space:sref.id,spaces:F.arrayUnion(sref.id)},{merge:true});
    try{await bt.commit();made=sref.id;showCode(code);pview('pDone');b.disabled=false;$('#pShare').onclick=()=>shareInvite(code);return}catch(e){console.warn(e);if(e?.code!=='permission-denied')break}}
   b.disabled=false;pmsg('Couldn’t create your space. Check your connection and try again.')};
  $('#pOpen').onclick=()=>{if(!made)return;ov.hidden=true;resolve(made)};
  $('#pJoin').onsubmit=async e=>{e.preventDefault();pmsg('');const code=$('#pjc').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
   if(code.length!==6){pmsg('Invite codes have 6 letters and numbers.');return}
   const b=e.submitter;if(b)b.disabled=true;
   try{const iv=await F.getDoc(F.doc(fdb,'invites/'+code));if(!iv.exists()){pmsg('No space has that code. Check it and try again.');if(b)b.disabled=false;return}
    const sid=iv.data().space,bt=F.writeBatch(fdb);
    bt.update(F.doc(fdb,'spaces/'+sid),{members:F.arrayUnion(uid)});bt.set(F.doc(fdb,'users/'+uid),{space:sid,spaces:F.arrayUnion(sid)},{merge:true});await bt.commit();
    history.replaceState(null,'',location.pathname+location.hash);ov.hidden=true;resolve(sid)}
   catch(er){console.warn(er);pmsg(er?.code==='permission-denied'?'That space already has two people in it. Ask them for a fresh code, or start your own space.':'Couldn’t join. Check your connection and try again.');if(b)b.disabled=false}};
 })}
 const checkSpace=async(id,uid)=>{try{const s=await F.getDoc(F.doc(fdb,'spaces/'+id));return s.exists()&&(s.data().members||[]).includes(uid)?s:null}catch(e){console.warn(e);return null}};
 async function enterSpace(uid){let ud={};const uref=F.doc(fdb,'users/'+uid);
  try{const us=await F.getDoc(uref);ud=us.exists()?us.data():{}}catch(e){console.warn(e)}
  let list=[...new Set([...(Array.isArray(ud.spaces)?ud.spaces:[]),...(ud.space?[ud.space]:[])])].filter(Boolean),sid=ud.space||list[0]||null,sp=null;
  if(sid){sp=await checkSpace(sid,uid);if(!sp){list=list.filter(x=>x!==sid);sid=null;for(const id of list){sp=await checkSpace(id,uid);if(sp){sid=id;break}else list=list.filter(x=>x!==id)}}}
  if(!sid){sid=await pairFlow(uid);sp=await F.getDoc(F.doc(fdb,'spaces/'+sid));list=[sid]}
  else if(new URLSearchParams(location.search).get('join')){const n=await pairFlow(uid,{cancel:true});if(n){location.replace(location.pathname);return}}
  if(ud.space!==sid||JSON.stringify(ud.spaces||[])!==JSON.stringify(list))F.setDoc(uref,{space:sid,spaces:list},{merge:true}).catch(e=>console.warn(e));
  B.switchTo=async id=>{try{await F.setDoc(uref,{space:id},{merge:true})}catch(e){console.warn(e)}location.reload()};
  B.addSpace=async()=>{const n=await pairFlow(uid,{cancel:true});if(n)location.reload()};
  B.listSpaces=async()=>{const out=[];for(const id of list){try{const s=id===sid?null:await F.getDoc(F.doc(fdb,'spaces/'+id));const x=id===sid?{members:SPACE.members,kind:KIND,code:SPACE.code}:(s&&s.exists()?s.data():null);if(!x)continue;
    let names=[];if(id===sid)names=x.members.filter(m=>m!==uid).map(m=>Nm(m));else{try{const ps=await F.getDocs(F.collection(fdb,'spaces/'+id+'/people'));(ps.docs||[]).forEach(d=>{if(d.id!==uid)names.push(d.data().nick||'')})}catch(_){}}
    names=names.filter(Boolean);out.push({id,kind:x.kind,code:x.code,full:(x.members||[]).length>=2,title:names.length?`You & ${names.join(', ')}`:(x.members||[]).length>=2?'You & them':'Just you so far'})}catch(e){console.warn(e)}}return out};
  $('#spb').hidden=false;
  const d=sp.data()||{};SPACE.id=sid;SPACE.code=d.code||'';SPACE.members=d.members||[];applyKind(d.kind);
  const base='spaces/'+sid+'/';db={doc:p=>wrap.doc(base+p),collection:p=>wrap.collection(base+p)};
  F.onSnapshot(F.doc(fdb,'spaces/'+sid),s=>{if(!s.exists())return;const x=s.data();SPACE.code=x.code||'';SPACE.members=x.members||[];if(!x.members?.includes(uid)){location.reload();return}if(x.kind!==KIND)applyKind(x.kind);rSpace();rHero()},e=>console.warn(e));
  B.setKind=k=>W(()=>F.updateDoc(F.doc(fdb,'spaces/'+sid),{kind:k==='friends'?'friends':'couple'}));
  B.leave=async()=>{const bt=F.writeBatch(fdb),rest=list.filter(x=>x!==sid);bt.update(F.doc(fdb,'spaces/'+sid),{members:F.arrayRemove(uid)});bt.set(uref,{spaces:rest,space:rest[0]||''},{merge:true});bt.delete(F.doc(fdb,base+'people/'+uid));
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


/* =====================================================================
   v2 additions: overlay queue, sad faces, stickers, spin wheel, date planner,
   voice notes, daydreams, new games, what's new, spaces switcher
   ===================================================================== */
const VER='2026-12-13b';
const OVQ=[];
function closeOv(){$('#ov').hidden=true;flushOv()}
function flushOv(){if(!$('#ov').hidden||!$('#hi').hidden||!$('#pair').hidden)return;const n=OVQ.shift();if(n)n()}
function queueOv(fn){if(!$('#ov').hidden||!$('#hi').hidden||!$('#pair').hidden)OVQ.push(fn);else fn()}
function paper(html,cls='paper'){const pap=$('#pap');pap.className=cls;pap.innerHTML=html;$('#ov').hidden=false;pap.querySelector('[data-close],button')?.focus()}
const todayStart=()=>new Date().setHours(0,0,0,0);
const hm=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
const localISO=d=>ymd(d)+'T'+hm(d);
const DATEW=()=>KIND==='friends'?'hangout':'date';

/* ---------- stickers ---------- */
const W5='stroke="#2a0b16" stroke-width="2.4" fill="none" stroke-linecap="round"';
const eyes=(y=30,dx=5)=>`<circle cx="${32-dx}" cy="${y}" r="2.2" fill="#2a0b16" stroke="none"/><circle cx="${32+dx}" cy="${y}" r="2.2" fill="#2a0b16" stroke="none"/>`;
const STK=[
 ['heart','Love heart',`<path d="M32 54C12 40 8 26 16 18c7-6 13-2 16 3 3-5 9-9 16-3 8 8 4 22-16 36z" fill="#ff4d6d"/><ellipse cx="22" cy="24" rx="5" ry="3" fill="#fff" opacity=".55" stroke="none"/>`],
 ['star','Gold star',`<path d="M32 6l7.6 16.4 17.9 2-13.3 12.2 3.7 17.7L32 45.4 16.1 54.3l3.7-17.7L6.5 24.4l17.9-2z" fill="#ffc533"/>${eyes(30)}<path d="M28 36q4 4 8 0" ${W5}/>`],
 ['sun','Sunshine',`${[0,1,2,3,4,5,6,7].map(k=>`<rect x="29" y="3" width="6" height="12" rx="3" fill="#ffd166" transform="rotate(${k*45} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="15" fill="#ffb703"/>${eyes(30)}<path d="M27 36q5 5 10 0" ${W5}/>`],
 ['moon','Sleepy moon',`<path d="M40 7a25 25 0 1 0 17 39A21 21 0 1 1 40 7z" fill="#ffe08a"/><path d="M22 34q3 3 6 0" ${W5}/><circle cx="50" cy="14" r="2" fill="#fff" stroke="none"/>`],
 ['daisy','Daisy',`${[0,1,2,3,4,5].map(k=>`<ellipse cx="32" cy="17" rx="8" ry="11" fill="#ff9ab3" transform="rotate(${k*60} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="9" fill="#ffc533"/>`],
 ['cherry','Cherries',`<path d="M24 40q4-20 16-30M42 42q-2-16-2-32" stroke="#2d6a4f" stroke-width="3" fill="none"/><ellipse cx="46" cy="12" rx="8" ry="4" fill="#52b788" transform="rotate(-25 46 12)"/><circle cx="22" cy="44" r="11" fill="#e63946"/><circle cx="43" cy="46" r="11" fill="#e63946"/><circle cx="18" cy="40" r="3" fill="#fff" opacity=".6" stroke="none"/>`],
 ['rainbow','Rainbow',`<path d="M8 46a24 24 0 0 1 48 0" stroke="#fff" stroke-width="22" fill="none"/><path d="M12 46a20 20 0 0 1 40 0" stroke="#ff4d6d" stroke-width="6" fill="none"/><path d="M18 46a14 14 0 0 1 28 0" stroke="#ffc533" stroke-width="6" fill="none"/><path d="M24 46a8 8 0 0 1 16 0" stroke="#5b8def" stroke-width="6" fill="none"/><circle cx="12" cy="48" r="6" fill="#f1f1f7"/><circle cx="52" cy="48" r="6" fill="#f1f1f7"/>`],
 ['cloud','Fluffy cloud',`<path d="M16 46a10 10 0 0 1 2-20 13 13 0 0 1 25-4 11 11 0 0 1 6 24z" fill="#cfe8ff"/>${eyes(36)}<path d="M29 41q3 2.5 6 0" ${W5}/>`],
 ['donut','Donut',`<circle cx="32" cy="32" r="23" fill="#f4a261"/><path d="M32 13a19 19 0 1 1-0.1 0z" fill="#ff8fab" stroke="none"/><circle cx="32" cy="32" r="7" fill="#fff"/>${[[22,22,20],[40,20,-30],[46,34,60],[20,40,10],[36,46,80],[26,30,45]].map(([x,y,r],i)=>`<rect x="${x}" y="${y}" width="6" height="2.4" rx="1.2" fill="${['#fff','#ffc533','#5b8def','#3cc6a0'][i%4]}" stroke="none" transform="rotate(${r} ${x} ${y})"/>`).join('')}`],
 ['coffee','Coffee date',`<path d="M44 28h4a7 7 0 0 1 0 14h-4" stroke="#ff7a9a" stroke-width="4" fill="none"/><rect x="12" y="22" width="34" height="30" rx="8" fill="#ff7a9a"/><ellipse cx="29" cy="24" rx="15" ry="4" fill="#6f4518" stroke="none"/><path d="M22 14q3-4 0-8M30 14q3-4 0-8M38 14q3-4 0-8" stroke="#c9a3b0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`],
 ['berry','Strawberry',`<path d="M32 56C16 46 12 30 18 22c5-6 22-6 28 0 6 8 2 24-14 34z" fill="#ff4d6d"/><path d="M20 20l6-4 6 4 6-4 6 4-6 3-6-2-6 2z" fill="#52b788"/>${[[24,30],[36,30],[30,38],[40,40],[22,40],[32,48]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2" fill="#ffe08a" stroke="none"/>`).join('')}`],
 ['sparkle','Sparkle',`<path d="M28 6C30 20 34 24 48 28 34 32 30 36 28 50 26 36 22 32 8 28 22 24 26 20 28 6z" fill="#b5a8ff"/><path d="M48 38c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8z" fill="#ffc533"/>`],
 ['balloon','Balloon',`<path d="M32 46q-4 6 2 10t-2 6" stroke="#83566a" stroke-width="2" fill="none"/><ellipse cx="32" cy="26" rx="16" ry="20" fill="#3cc6a0"/><path d="M29 45h6l-3 4z" fill="#3cc6a0"/><ellipse cx="25" cy="18" rx="4" ry="6" fill="#fff" opacity=".45" stroke="none"/>`],
 ['bow','Ribbon',`<path d="M32 32L12 18q-6 14 0 28zM32 32l20-14q6 14 0 28z" fill="#ff7a9a"/><path d="M30 34l-8 20 6-2 4 4 4-22zM34 34l8 20-6-2" fill="#ff4d6d"/><circle cx="32" cy="32" r="6" fill="#c21e56"/>`],
 ['smiley','Smiley',`<circle cx="32" cy="32" r="24" fill="#ffc533"/>${eyes(28,7)}<path d="M22 36q10 12 20 0" ${W5}/><circle cx="18" cy="36" r="4" fill="#ff7a9a" opacity=".5" stroke="none"/><circle cx="46" cy="36" r="4" fill="#ff7a9a" opacity=".5" stroke="none"/>`],
 ['planet','Little planet',`<circle cx="32" cy="32" r="16" fill="#a493ff"/><ellipse cx="32" cy="34" rx="28" ry="8" stroke="#ffd166" stroke-width="4" fill="none" transform="rotate(-18 32 34)"/><circle cx="26" cy="27" r="3" fill="#c9bfff" stroke="none"/>`]];
const STKM={};STK.forEach(([k,n,s])=>STKM[k]={k,n,s});
const stk=(k,sz=64,cls='')=>{const s=STKM[k];return s?`<svg class="stk ${cls}" viewBox="0 0 64 64" width="${sz}" height="${sz}" role="img" aria-label="${esc(s.n)}"><g stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${s.s}</g></svg>`:''};
const stkFor=day=>STK[((dayNo(day)%STK.length)+STK.length)%STK.length][0];
const MILES=[[1,'First hello','#ff7a9a'],[3,'Getting cosy','#ffc533'],[7,'One whole week','#3cc6a0'],[14,'Two weeks strong','#5b8def'],[30,'A month of us','#a493ff'],[50,'Fifty days','#ff9f43'],[100,'Hundred club','#ff4d6d'],[200,'Two hundred','#7fb7a4'],[365,'A whole year','#c99a52']];
const milestone=(n,col,locked,sz=78)=>{const c=locked?'#d9cdd2':col;return `<svg class="mile${locked?' locked':''}" viewBox="0 0 80 96" width="${sz}" height="${sz*1.2}" aria-hidden="true"><path d="M26 58l-8 32 14-8 8 12 6-34zM54 58l8 32-14-8-8 12-6-34z" fill="${locked?'#e8dde1':'#c21e56'}"/><g fill="${c}">${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8;return `<circle cx="${(40+28*Math.cos(a)).toFixed(1)}" cy="${(40+28*Math.sin(a)).toFixed(1)}" r="7"/>`}).join('')}<circle cx="40" cy="40" r="28"/></g><circle cx="40" cy="40" r="21" fill="#fff" opacity="${locked?.6:.92}"/><text x="40" y="47" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="${n>99?18:22}" fill="${locked?'#b8a6ae':'#2a0b16'}">${locked?'?':n}</text></svg>`};
const flame=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ff9f43"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 2-3 0 1 1 1 1 1 0-1-1-2 0-3z" fill="#ffc533"/></svg>`;
let visitDone=false;
function checkVisit(){if(visitDone||!me||!S.people[me]||!S.visitsLoaded)return;const today=ymd(new Date()),v=S.visits[me]||{};if(v.last===today){visitDone=true;return}
 visitDone=true;const y=new Date();y.setDate(y.getDate()-1);const streak=v.last===ymd(y)?(Number(v.streak)||0)+1:1,total=(Number(v.total)||0)+1;
 const days=[...(Array.isArray(v.days)?v.days:[]).filter(d=>d!==today),today].slice(-400),best=Math.max(Number(v.best)||0,streak);
 W(()=>db.doc('visits/'+me).set({days,total,streak,best,last:today}));
 const ms=MILES.find(([n])=>n===total),k=stkFor(today);
 queueOv(()=>{paper(`<div class="gift"><p class="mute small">Day ${total.toLocaleString()} · ${flame} ${streak}-day streak</p>
  ${ms?`<div class="pop">${milestone(ms[0],ms[2],false,110)}</div><h3>Milestone unlocked: ${esc(ms[1])}!</h3><p class="mute">You’ve opened Us Two on ${total} day${total>1?'s':''}. Here’s today’s sticker too:</p><div class="pop2">${stk(k,72)}</div>`
  :`<div class="pop">${stk(k,120)}</div><h3>Today’s sticker: ${esc(STKM[k].n)}</h3><p class="mute">Come back tomorrow for another one. ${nextMile(total)}</p>`}
  <div class="row" style="justify-content:center"><button class="pri" data-close>Yay!</button><button data-gostk>See my sticker book</button></div></div>`,'paper gift-p');hearts(ms?16:6)})}
const nextMile=t=>{const n=MILES.find(([d])=>d>t);return n?`${n[0]-t} more day${n[0]-t>1?'s':''} until “${n[1]}”.`:''};
function rStickers(){const c=$('#stkcard');if(!c)return;const p=pid();
 const one=(id,mine)=>{const v=S.visits[id]||{},days=Array.isArray(v.days)?v.days:[],got=new Set(days.map(stkFor)),total=Number(v.total)||0;
  return {v,got,total,html:`<div class="stkp"><b>${esc(mine?'You':Nm(id))}</b> <span class="mute small">${total} day${total===1?'':'s'} · ${flame} ${Number(v.last===ymd(new Date())||(()=>{const y=new Date();y.setDate(y.getDate()-1);return v.last===ymd(y)})()?v.streak:0)||0}-day streak · best ${Number(v.best)||0}</span></div>`}};
 const m=one(me,true),t=p?one(p,false):null;
 $('#stkwho').innerHTML=m.html+(t?t.html:'');
 $('#stkmiles').innerHTML=MILES.map(([n,l,col])=>{const got=m.total>=n;return `<div class="ms" title="${esc(l)}">${milestone(n,col,!got,58)}<small>${esc(got?l:`${n} days`)}</small></div>`}).join('');
 $('#stkall').innerHTML=STK.map(([k,n])=>`<div class="sk ${m.got.has(k)?'':'no'}" title="${esc(n)}">${stk(k,46)}<small>${esc(m.got.has(k)?n:'???')}</small></div>`).join('');
 $('#stkcount').textContent=`${m.got.size} of ${STK.length} stickers collected`}

/* ---------- spin the wheel ---------- */
const WHEEL_LAGOS=[['Rufus & Bee','Bowling and arcade games at Rufus & Bee, Twinwaters, Lekki','out lagos'],['Canopy walk','Canopy walk at Lekki Conservation Centre','out cheap lagos'],['Nike Art Gallery','Get lost in Nike Art Gallery, Lekki','out cheap lagos'],['Tarkwa Bay','Boat ride to Tarkwa Bay for a beach day','out lagos'],['Leisure Lake','Boat ride and picnic at Lekki Leisure Lake','out lagos'],['Afrika Shrine','Live music night at the New Afrika Shrine, Ikeja','out cheap lagos'],['Ikeja City Mall','Movie at Ikeja City Mall, then gelato at Hans & René','out lagos'],['The Palms','Window-shop at The Palms, Lekki, and grab a snack','out cheap lagos'],['Ice cream run','Sundaes at The Ice Cream Factory (Lekki Phase 1 or Ikeja GRA)','out cheap lagos'],['Upbeat Centre','Trampolines and games at Upbeat, Lekki Phase 1','out lagos'],['Terra Kulture','Catch a play at Terra Kulture, Victoria Island','out lagos'],['Link Bridge','Sunset walk on the Lekki–Ikoyi Link Bridge','out cheap lagos'],['Freedom Park','An evening out at Freedom Park, Lagos Island','out cheap lagos'],['Bingchun','Ice cream and bubble tea at Bingchun (Lekki, Ikeja or Ikorodu)','out cheap lagos'],['Skate park','Skate, or watch the skaters, at the WAF Skatepark in Freedom Park','out cheap lagos']];
const WHEEL_GC=[['Blanket fort','Movie night in a blanket fort','home cheap'],['Cook-off','Cook jollof together — loser washes up','home cheap'],['Karaoke','Karaoke night in the living room','home cheap'],['Spa night','Face masks, candles and slow music','home cheap'],['Paint & sip','Paint each other badly, then swap','home cheap'],['Breakfast in bed','Make each other breakfast in bed','home cheap'],['Ludo & Whot','Ludo or Whot night — winner picks dessert','home cheap'],['Slow dance','Slow dance in the kitchen to your playlist','home cheap'],['Stargazing','Find a quiet rooftop and look at the stars','out cheap'],['Suya & drive','Suya and a late-night drive','out cheap'],['Picnic','Picnic with small chops and zobo','out cheap'],['Photo walk','Take portraits of each other around town','out cheap'],['Bike ride','Rent bikes and ride around together','out cheap'],['Puzzle night','A 500-piece puzzle, snacks and a playlist','home cheap'],['Surprise me','One of you plans a surprise date for the other','home out']];
const WHEEL_GF=[['Movie marathon','Movie marathon with all the snacks','home cheap'],['Cook-off','Cook jollof together — loser washes up','home cheap'],['Karaoke','Karaoke night in the living room','home cheap'],['Spa night','Face masks, nails and good music','home cheap'],['Paint & sip','Paint each other badly, then swap','home cheap'],['Sleepover','Old-school sleepover with gist till 3am','home cheap'],['Ludo & Whot','Ludo or Whot night — winner picks dessert','home cheap'],['Dance battle','TikTok dance battle — film it','home cheap'],['Stargazing','Find a quiet rooftop and look at the stars','out cheap'],['Suya run','Suya and a late-night drive','out cheap'],['Picnic','Picnic with small chops and zobo','out cheap'],['Photo walk','Take portraits of each other around town','out cheap'],['Bike ride','Rent bikes and ride around together','out cheap'],['Puzzle night','A 500-piece puzzle, snacks and a playlist','home cheap'],['Surprise me','One of you plans a surprise hangout','home out']];
const mix=(a,b)=>a.flatMap((x,i)=>b[i]?[x,b[i]]:[x]);
const WHEEL_C=mix(WHEEL_LAGOS,WHEEL_GC),WHEEL_F=mix(WHEEL_LAGOS,WHEEL_GF);
let wtype='any',wrot=0,wspinning=false,wcur=null;
const wItems=()=>(KIND==='friends'?WHEEL_F:WHEEL_C).filter(x=>wtype==='any'||x[2].includes(wtype));
const WFILL=[['var(--pri)','var(--onpri)'],['var(--sun)','#2a0b16'],['#ff9ab3','#2a0b16'],['var(--blush)','var(--ink)']];
function rWheel(){const svg=$('#wsvg');if(!svg)return;const it=wItems(),n=it.length,a=360/n,R=200;
 const pt=(deg,r)=>[(r*Math.sin(deg*Math.PI/180)).toFixed(2),(-r*Math.cos(deg*Math.PI/180)).toFixed(2)];
 svg.innerHTML=`<circle r="${R+8}" fill="var(--berry)"/>`+it.map((x,i)=>{const [x1,y1]=pt(i*a,R),[x2,y2]=pt((i+1)*a,R),c=(i+.5)*a,f=WFILL[(n%4===1&&i===n-1)?1:i%4];
  return `<path d="M0 0L${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}Z" fill="${f[0]}" stroke="var(--berry)" stroke-width="1.5"/><text transform="rotate(${(c-90).toFixed(2)}) translate(${R-16} 0)" text-anchor="end" dominant-baseline="middle" fill="${f[1]}" font-size="${n>20?12:14}" font-weight="700" font-family="DM Sans,system-ui,sans-serif">${esc(x[0])}</text>`}).join('')
  +[...Array(n)].map((_,i)=>{const [x,y]=pt(i*a,R+4);return `<circle cx="${x}" cy="${y}" r="3.4" class="bulb" style="animation-delay:${(i%2)*.25}s"/>`}).join('');
 svg.style.transition='none';svg.style.transform=`rotate(${wrot}deg)`}
function spinWheel(){if(wspinning)return;const it=wItems();if(it.length<2)return;wspinning=true;$('#wres').hidden=true;
 const n=it.length,a=360/n,t=Math.floor(Math.random()*n),c=(t+.5)*a+(Math.random()-.5)*a*.6;
 const delta=((-c-wrot)%360+720)%360;wrot+=360*6+delta;const svg=$('#wsvg'),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 $('#wbox').classList.add('spinning');void svg.offsetWidth;svg.style.transition=red?'none':'transform 5.2s cubic-bezier(.12,.75,.1,1)';svg.style.transform=`rotate(${wrot}deg)`;
 setTimeout(()=>{wspinning=false;$('#wbox').classList.remove('spinning');wcur=it[t];showWheelResult(wcur,true);hearts(10);
  if(db&&me)W(()=>db.doc('misc/wheel').set({label:wcur[0],full:wcur[1],by:me,at:Date.now()}))},red?50:5300)}
function showWheelResult(x,mine){const r=$('#wres');r.hidden=false;r.innerHTML=`<p class="mute small">${mine?'The wheel says':'Last spin'}</p><h3>${esc(x[1]||x[0])}</h3><div class="row"><button class="pri" data-wplan>Plan this ${DATEW()}</button><button data-wbucket>Add to bucket list</button></div>`}
function rWheelLast(){const w=S.wheel,e=$('#wlast');if(!e)return;e.textContent=w&&w.label?`Last spin: ${w.label} · by ${w.by===me?'you':Nm(w.by)} · ${ago(w.at)}`:''}

/* ---------- date planner ---------- */
const planT=x=>new Date(`${x.date}T${x.time||'23:59'}`).getTime();
const planDone=x=>x.st==='done'||(x.st!=='skipped'&&planT(x)<Date.now());
function rDates(){const box=$('#plist');if(!box)return;const now=Date.now(),t0=todayStart();
 const up=S.plans.filter(x=>x.st!=='skipped'&&!planDone(x)).sort((a,b)=>planT(a)-planT(b));
 const done=S.plans.filter(x=>planDone(x)&&x.st!=='skipped').sort((a,b)=>planT(b)-planT(a));
 const skip=S.plans.filter(x=>x.st==='skipped').sort((a,b)=>planT(b)-planT(a));
 const when=x=>{const d=pday(x.date),days=Math.round((d-t0)/864e5);const ds=d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})+(x.time?' · '+x.time:'');return {ds,days}};
 const item=(x,kind)=>{const w=when(x),auto=kind==='done'&&x.st!=='done';
  const tag=kind==='up'?(w.days===0?'Today!':w.days===1?'Tomorrow':`In ${w.days} days`):kind==='done'?(auto?'Ticked automatically':'Happened'):"Didn't happen";
  return `<li class="plan ${kind}"><label class="tick"><input type="checkbox" data-ptick="${esc(x.id)}" ${kind==='done'?'checked':''} aria-label="It happened"><span></span></label><div class="t"><b>${esc(x.title)}</b><div class="small mute">${esc(w.ds)}${x.place?' · '+esc(x.place):''}</div>${x.note?`<div class="hand">${esc(x.note)}</div>`:''}<span class="ptag ${kind}">${esc(tag)}</span>${kind==='done'?` <button class="x" data-pskip="${esc(x.id)}">It didn’t happen</button> <a class="x" href="#memories">Add a photo</a>`:''}</div><button class="x" data-pdel="${esc(x.id)}">Delete</button></li>`};
 box.innerHTML=(up.length?`<p class="rg">Coming up</p><ul class="clean pl">${up.map(x=>item(x,'up')).join('')}</ul>`:`<div class="empty">Nothing planned yet. Spin the wheel or add a ${DATEW()} above.</div>`)
  +(done.length?`<p class="rg">Done ✓</p><ul class="clean pl">${done.slice(0,30).map(x=>item(x,'done')).join('')}</ul>`:'')
  +(skip.length?`<details><summary>Didn’t happen (${skip.length})</summary><ul class="clean pl">${skip.map(x=>item(x,'skip')).join('')}</ul></details>`:'');
 $('#pcount').textContent=done.length?`${done.length} ${DATEW()}${done.length>1?'s':''} done together`:''}
const nextPlan=()=>S.plans.filter(x=>x.st!=='skipped'&&!planDone(x)).sort((a,b)=>planT(a)-planT(b))[0]||null;
async function addPlan(){const title=$('#ptitle').value.trim(),date=$('#pdate').value,time=$('#ptime').value,place=$('#pplace').value.trim(),note=$('#pnote').value.trim();
 if(!title||!date){toast('Add what and when');return false}
 const ref=db.collection('plans').doc(),now=Date.now(),id=ref.id;
 const ok=await W(()=>ref.set({title,date,time,place,note,st:'planned',by:me,at:now}));if(!ok)return false;
 if($('#prem').checked){const when=new Date(`${date}T${time||'09:00'}`),list=[];
  const before=new Date(when);before.setDate(before.getDate()-1);before.setHours(18,0,0,0);
  if(before.getTime()>now)list.push({text:`Tomorrow: ${title}`,due:localISO(before)});
  const same=time?new Date(when.getTime()-2*36e5):new Date(`${date}T09:00`);
  if(same.getTime()>now)list.push({text:`Today: ${title}${time?' at '+time:''}`,due:localISO(same)});
  for(const r of list)await W(()=>db.collection('reminders').add({...r,for:'both',by:me,done:false,at:now,plan:id}))}
 return true}

/* ---------- voice notes for letters ---------- */
let vrec=null,vchunks=[],vblob=null,vdur=0,vt0=0,vtick=null,vstream=null;
const VMAX=60;
const vfmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function vui(){const b=$('#vbtn');if(!b)return;const recording=!!(vrec&&vrec.state==='recording');
 b.classList.toggle('rec',recording);$('#vlbl').textContent=recording?'Stop recording':vblob?'Record again':'Record a voice note';
 $('#vdel').hidden=!vblob||recording;$('#vprev').hidden=!vblob||recording;if(!recording)$('#vtime').textContent=vblob?vfmt(vdur):''}
async function vstart(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('This browser can’t record audio. Try Chrome or Safari.');return}
 try{vstream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Allow the microphone to record a voice note.');return}
 const types=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];
 const mt=types.find(t=>MediaRecorder.isTypeSupported?.(t))||'';
 try{vrec=new MediaRecorder(vstream,{...(mt?{mimeType:mt}:{}),audioBitsPerSecond:32000})}catch(_){vrec=new MediaRecorder(vstream)}
 vchunks=[];vrec.ondataavailable=e=>{if(e.data&&e.data.size)vchunks.push(e.data)};
 vrec.onstop=()=>{clearInterval(vtick);vdur=Math.min(VMAX,(Date.now()-vt0)/1000);vblob=new Blob(vchunks,{type:vrec.mimeType||mt||'audio/webm'});vstream?.getTracks().forEach(t=>t.stop());
  const a=$('#vprev');if(a.dataset.u)URL.revokeObjectURL(a.dataset.u);a.dataset.u=URL.createObjectURL(vblob);a.src=a.dataset.u;vui()};
 vrec.start(250);vt0=Date.now();vblob=null;vui();
 vtick=setInterval(()=>{const s=(Date.now()-vt0)/1000;$('#vtime').textContent=`${vfmt(s)} / ${vfmt(VMAX)}`;if(s>=VMAX)vrec.stop()},250)}
function vclear(){vblob=null;vdur=0;const a=$('#vprev');if(a.dataset.u){URL.revokeObjectURL(a.dataset.u);delete a.dataset.u}a.removeAttribute('src');vui()}
const blobURL=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
const okAudio=s=>typeof s==='string'&&s.length<1000000&&/^data:audio\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(s);
const micSvg=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
async function loadVoice(id){const box=$('#vplay');if(!box)return;
 try{const v=await db.doc('voices/'+id).get();if(!$('#vplay'))return;const d=v.exists&&v.data();
  if(d&&okAudio(d.data)){box.innerHTML=`<p class="small mute" style="margin:0 0 6px">${micSvg} Voice note · ${esc(vfmt(Number(d.dur)||0))}</p><audio controls preload="metadata" src="${d.data}"></audio>`;
   box.querySelector('audio').addEventListener('error',()=>{box.insertAdjacentHTML('beforeend','<p class="small mute">This phone can’t play this recording. Try opening the letter on another device.</p>')},{once:true})}
  else box.innerHTML='<p class="small mute">The voice note couldn’t be loaded.</p>'}catch(_){box.innerHTML='<p class="small mute">The voice note couldn’t be loaded. Check your connection.</p>'}}

/* ---------- daydreams ---------- */
const DCATS={home:['Our home','#ffd6a5'],travel:['Travel','#a0e7e5'],adv:['Adventures','#b4f8c8'],family:['Family','#ffc6e0'],work:['Work & money','#fbe7a1'],little:['Little things','#e2d1ff']};
const dcat=k=>{const c=DCATS[k]||DCATS.little;return [k==='family'&&KIND==='friends'?'People we love':c[0],c[1]]};
let dfil='all';
function rDreams(){const b=$('#dboard');if(!b)return;const p=pid();
 $('#dseg').innerHTML=[['all','All'],...Object.keys(DCATS).map(k=>[k,dcat(k)[0]]),['real','Came true']].map(([k,l])=>`<button type="button" data-dfil="${k}" aria-pressed="${dfil===k}">${esc(l)}</button>`).join('');
 const L=S.dreams.filter(d=>dfil==='all'?true:dfil==='real'?d.real:d.cat===dfil);
 b.innerHTML=L.length?L.map(d=>{const [cl,col]=dcat(d.cat),ag=d.agree||{},both=ag[me]&&p&&ag[p],meToo=!!ag[me];
  return `<article class="dream${d.real?' real':''}" style="--dc:${col}">${okImg(d.img)?`<img src="${d.img}" alt="" loading="lazy">`:''}<span class="dcat">${esc(cl)}</span><p class="hand">${esc(d.text)}</p>
  <div class="dmeta small">${esc(d.by===me?'You':Nm(d.by))} · ${esc(ago(d.at))}${both?' · <b>You both dream this</b>':d.by===me&&p&&ag[p]?` · <b>${esc(Nm(p))}: me too!</b>`:''}</div>
  <div class="row dact">${d.by!==me?`<button class="x${meToo?' on':''}" data-dagree="${esc(d.id)}">${heartSvg(meToo?'#ff4d6d':'none',16,'style="stroke:#ff4d6d;stroke-width:2"')} ${meToo?'Me too!':'Me too'}</button>`:''}<button class="x" data-dreal="${esc(d.id)}">${d.real?'Not yet':'It came true ✨'}</button>${d.by===me?`<button class="x" data-ddel="${esc(d.id)}">Delete</button>`:''}</div></article>`}).join('')
  :`<div class="empty" style="grid-column:1/-1">${dfil==='all'?'No daydreams yet. What does your future together look like?':'Nothing here yet.'}</div>`}

/* ---------- new games ---------- */
const KNOW=[["My perfect weekend is…",["Sleeping in","Out with people","A small trip","Binge-watching"]],["If I could only eat one thing forever…",["Jollof rice","Pizza","Suya","Ice cream"]],["The first thing I do when I wake up is…",["Check my phone","Pray or meditate","Brush my teeth","Go back to sleep"]],["My dream holiday is…",["A beach resort","A big city","The mountains","A road trip"]],["When I’m stressed I…",["Go quiet","Talk it out","Eat","Sleep"]],["My favourite time of day is…",["Morning","Afternoon","Evening","Late night"]],["The superpower I’d pick is…",["Flying","Invisibility","Teleporting","Reading minds"]],["My go-to drink is…",["Water","A soft drink","Coffee or tea","Juice or a smoothie"]],["In a group I’m the…",["Planner","Joker","Listener","Late one"]],["What scares me most?",["Heights","Insects","Being alone","Failing"]],["My comfort show is a…",["Comedy","Drama","Reality show","Anime or cartoon"]],["I’d rather receive…",["Sweet words","A gift","Quality time","A long hug"]],["Extra money goes on…",["Clothes","Food","Savings","Gadgets"]],["On repeat for me right now is…",["Afrobeats","R&B","Gospel","Pop or rap"]],["When I’m sick I want…",["To be left alone","Lots of attention","Pepper soup","Movies in bed"]],["My hidden talent is…",["Cooking","Dancing","Singing","Drawing"]],["On a rainy day I’m…",["Under a blanket","Dancing in it","Napping","Eating"]],["If I’m late it’s because of…",["Outfit changes","Traffic","Oversleeping","Losing track of time"]],["My dream job vibe is…",["Creative","Being the boss","Helping people","Travelling"]],["Pick my pet",["A dog","A cat","A fish","No pets, thanks"]],["My go-to karaoke song would be…",["A slow love song","An Afrobeats hit","A gospel song","A rap verse"]],["At a party I’m usually…",["On the dance floor","By the food","Deep in gist","Ready to go home"]]];
const STORY=["Once upon a time, two people found a mysterious key under their door…","It was 2am when the phone rang and a voice said: “You won.”","The bus stopped in a town that wasn’t on any map…","We opened the fridge and found a tiny dragon eating our jollof…","On the first day of our road trip, the car started talking…","The letter said: “Meet me at the beach at sunset. Come alone.”","Somebody swapped our phones, and now we were living each other’s lives…","The moment the power went out, the music started playing by itself…"];
const NEWG=new Set(['know','ttal','story']);
GAMES.push(['know','How well do you know me?','Answer, then they guess'],['ttal','Two truths and a lie','Spot the lie'],['story','Story together','Write a story, a line each']);
function badge2(k,g){const p=pid();
 if(k==='know')return (g.setter===me&&g.ans<0)||(g.setter!==me&&g.ans>=0&&g.guess<0)?'Your turn':'';
 if(k==='ttal')return g.s&&g.setter!==me&&g.pick<0?'Your guess':'';
 if(k==='story'){const L=g.lines||[];return L.length&&L.length<10&&L[L.length-1].by!==me?'Your line':''}return''}
async function newGame2(k){const g=S.games[k],p=pid();
 if(k==='know'){const used=g?.q??-1;let q;do{q=Math.floor(Math.random()*KNOW.length)}while(q===used&&KNOW.length>1);
  const setter=g&&g.guess>=0?(g.setter===me?p||me:me):me;await W(()=>db.doc('games/know').set({q,setter,ans:-1,guess:-1,s:g?.s||{},at:Date.now()}))}
 if(k==='ttal')await W(()=>db.doc('games/ttal').set({setter:me,s:null,lie:-1,pick:-1,sc:g?.sc||{},at:Date.now()}));
 if(k==='story'){const i=Math.floor(Math.random()*STORY.length);await W(()=>db.doc('games/story').set({start:STORY[i],lines:[],at:Date.now()}))}}
function rGames2(g,ga,p){
 if(game==='know'){if(!g||g.q==null){ga.innerHTML=`<p class="gs">How well do you know each other?</p><p class="mute">One of you answers a question about yourself. The other guesses. Then swap.</p><button class="pri" data-new="know">Start</button>`;return true}
  const [q,opts]=KNOW[g.q%KNOW.length],s=g.s||{},setterN=Nm(g.setter),sc=`<div class="row" style="gap:24px;margin:6px 0 14px"><div><div class="score">${Number(s[me])||0}</div><span class="small mute">You</span></div><div><div class="score">${Number(s[p])||0}</div><span class="small mute">${esc(Nm(p))}</span></div></div>`;
  if(g.ans<0){ga.innerHTML=g.setter===me?`<p class="gs">Answer honestly. ${esc(Nm(p))} will try to guess.</p><div class="qcard" style="min-height:0"><p>${esc(q)}</p></div><div class="opts">${opts.map((o,i)=>`<button data-kans="${i}">${esc(o)}</button>`).join('')}</div>${sc}`
   :`<p class="gs">${esc(setterN)} is answering a question about themselves…</p><p class="mute">You’ll guess their answer next.</p>${sc}`;return true}
  if(g.guess<0){ga.innerHTML=g.setter===me?`<p class="gs">Waiting for ${esc(nm(p))} to guess…</p><div class="qcard" style="min-height:0"><p>${esc(q)}</p><small>You picked: ${esc(opts[g.ans])}</small></div>${sc}`
   :`<p class="gs">Guess ${esc(setterN)}’s answer</p><div class="qcard" style="min-height:0"><p>${esc(q)}</p></div><div class="opts">${opts.map((o,i)=>`<button data-kguess="${i}">${esc(o)}</button>`).join('')}</div>${sc}`;return true}
  const right=g.guess===g.ans,guesser=g.setter===me?p:me;
  ga.innerHTML=`<p class="gs">${right?(guesser===me?'You got it! 🎉':`${esc(Nm(guesser))} got it!`):(guesser===me?'Not quite!':`${esc(Nm(guesser))} missed this one`)}</p><div class="qcard" style="min-height:0"><p>${esc(q)}</p><small>${esc(setterN)}’s answer: <b>${esc(opts[g.ans])}</b>${right?'':` · guessed: ${esc(opts[g.guess])}`}</small></div>${sc}<div class="row"><button class="pri" data-new="know">Next round (swap)</button></div>`;return true}
 if(game==='ttal'){const sc=g?.sc||{},scH=`<div class="row" style="gap:24px;margin:6px 0 14px"><div><div class="score">${Number(sc[me])||0}</div><span class="small mute">You</span></div><div><div class="score">${Number(sc[p])||0}</div><span class="small mute">${esc(Nm(p))}</span></div></div>`;
  const form=`<form id="tf" class="card" style="max-width:520px"><h3 style="margin-top:0">Write two truths and one lie</h3><p class="mute small">Tick the one that’s the lie. ${esc(Nm(p))} has to spot it.</p>${[0,1,2].map(i=>`<div class="trow"><input type="radio" name="tl" value="${i}" ${i===2?'checked':''} aria-label="Statement ${i+1} is the lie"><input id="t${i}" maxlength="90" required placeholder="${['I’ve been to Abuja three times','I can’t whistle','I once ate 10 puff-puffs in one go'][i]}"></div>`).join('')}<div class="row" style="margin-top:12px"><button class="pri">Send</button></div></form>`;
  if(!g||!g.s){ga.innerHTML=(g&&g.setter&&g.setter!==me?`<p class="mute">${esc(Nm(g.setter))} is writing… or you can write yours.</p>`:'')+scH+form;return true}
  if(g.pick<0){ga.innerHTML=g.setter===me?`<p class="gs">Waiting for ${esc(nm(p))} to spot your lie…</p><ul class="clean tl">${g.s.map((x,i)=>`<li class="${i===g.lie?'lie':''}">${esc(x)}${i===g.lie?' <span class="small mute">(your lie)</span>':''}</li>`).join('')}</ul>${scH}`
   :`<p class="gs">Which one is ${esc(Nm(g.setter))}’s lie?</p><div class="opts">${g.s.map((x,i)=>`<button data-tpick="${i}">${esc(x)}</button>`).join('')}</div>${scH}`;return true}
  const right=g.pick===g.lie,guesser=g.setter===me?p:me;
  ga.innerHTML=`<p class="gs">${right?(guesser===me?'You caught the lie!':`${esc(Nm(guesser))} caught your lie!`):(guesser===me?'Fooled you!':`You fooled ${esc(nm(guesser))}!`)}</p><ul class="clean tl">${g.s.map((x,i)=>`<li class="${i===g.lie?'lie':'truth'}">${esc(x)} <span class="small mute">${i===g.lie?'— the lie':'— true'}</span></li>`).join('')}</ul>${scH}<div class="row"><button class="pri" data-new="ttal">Your turn to write</button></div>`;return true}
 if(game==='story'){if(!g||!g.start){ga.innerHTML=`<p class="gs">Write a story together</p><p class="mute">You get a first line. Take turns adding one line each, ten lines in all.</p><button class="pri" data-new="story">Start a story</button>`;return true}
  const L=g.lines||[],done=L.length>=10,last=L[L.length-1],myTurn=!done&&(!last||last.by!==me);
  ga.innerHTML=`<p class="gs">${done?'The end!':myTurn?'Your line':`Waiting for ${esc(nm(p))}…`} <span class="mute small">${L.length}/10</span></p><div class="story paper lined"><p class="hand">${esc(g.start)}</p>${L.map(x=>`<p class="hand ${x.by===me?'me':'them'}">${esc(x.t)}</p>`).join('')}</div>
  ${myTurn?`<form id="sf" class="row" style="flex-wrap:nowrap;margin-top:12px"><input id="sl" maxlength="140" required placeholder="And then…" autocomplete="off"><button class="pri" style="flex:none">Add</button></form>`:''}<div class="row" style="margin-top:12px"><button data-new="story">${done?'New story':'Start over'}</button></div>`;return true}
 return false}

/* ---------- what's new ---------- */
function showNew(force){let seenV='';try{seenV=localStorage.getItem('ust-new')||''}catch(_){}
 if(!force&&seenV===VER)return;try{localStorage.setItem('ust-new',VER)}catch(_){}
 if(!force&&Date.now()-(Number(S.people[me]?.joined)||0)<6e5)return;
 const items=[['heart',`Voice notes on letters`,'Record up to a minute and seal it inside a letter.'],['planet','More than one space','Have a space with your partner and others with friends. Switch from the Spaces button at the top.'],['star','Spin the wheel',`30 ${DATEW()} ideas on a wheel in the Dates tab, half of them real Lagos spots.`],['bow','Five new themes','Vampire, Gothic, Sunset pop, Ocean and Lime fizz. Change it in the Us tab.'],['coffee',`${KIND==='friends'?'Hangout':'Date'} planner`,'Plan it, get reminded the day before and on the day, and watch it tick itself off.'],['sparkle','Daily stickers','Open the app each day for a sticker. Milestones unlock at 1, 3, 7, 14, 30, 50, 100 and more days.'],['cloud','Daydreams','A board for what you want the future to look like.'],['balloon','Three new games','How well do you know me?, Two truths and a lie, and Story together.'],['moon','Sad faces','If someone hasn’t shared their mood today, their face turns sad.']];
 queueOv(()=>paper(`<h3>What’s new in Us Two</h3><ul class="clean whatsnew">${items.map(([k,t,d])=>`<li>${stk(k,40)}<div><b>${esc(t)}</b><div class="small mute">${esc(d)}</div></div></li>`).join('')}</ul><div class="row"><button class="pri" data-close>Got it</button></div>`))}

/* ---------- spaces overlay ---------- */
async function openSpaces(){if(!B.listSpaces)return;paper(`<h3>Your spaces</h3><p class="mute">Loading…</p>`);
 const L=await B.listSpaces();if($('#ov').hidden)return;
 paper(`<h3>Your spaces</h3><p class="mute small">Each space is just you and one other person. Switch any time.</p><ul class="clean spl">${L.map(s=>`<li class="${s.id===SPACE.id?'cur':''}"><div><b>${esc(s.title)}</b><div class="small mute">${s.kind==='friends'?'Friends':'Partners'}${s.full?'':' · waiting for them to join · code '+esc(s.code)}</div></div>${s.id===SPACE.id?'<span class="small mute">You’re here</span>':`<button class="pri" data-spgo="${esc(s.id)}">Open</button>`}</li>`).join('')}</ul>
 <div class="row" style="margin-top:14px"><button data-spadd>Start or join another space</button><button data-close>Close</button></div>`)}

/* ---------- clicks + forms for the new parts ---------- */
document.addEventListener('click',async e=>{const t=e.target.closest('button,input[type=checkbox]');if(!t)return;const d=t.dataset;
 if('gostk' in d){closeOv();location.hash='#ustwo';setTimeout(()=>$('#stkcard')?.scrollIntoView({behavior:'smooth'}),60);return}
 if(d.wt){wtype=d.wt;document.querySelectorAll('#wseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.wt===wtype));rWheel();return}
 if('wplan' in d&&wcur){$('#ptitle').value=wcur[1]||wcur[0];$('#pf').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#pdate').focus(),400);return}
 if('wbucket' in d&&wcur){if(await W(()=>db.collection('bucket').add({text:wcur[1]||wcur[0],done:false,by:me,at:Date.now()})))toast('Added to your bucket list');return}
 if(d.ptick){const x=S.plans.find(z=>z.id===d.ptick);if(!x)return;const st=t.checked?'done':(planT(x)>Date.now()?'planned':'skipped');if(st==='done')hearts(8);await W(()=>db.doc('plans/'+x.id).update({st}));return}
 if(d.pskip){await W(()=>db.doc('plans/'+d.pskip).update({st:'skipped'}));return}
 if(d.pdel){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tap again to delete';return}const id=d.pdel;await W(()=>db.doc('plans/'+id).delete());S.rem.filter(r=>r.plan===id).forEach(r=>W(()=>db.doc('reminders/'+r.id).delete()));return}
 if(d.dfil){dfil=d.dfil;rDreams();return}
 if(d.dagree){const x=S.dreams.find(z=>z.id===d.dagree);if(!x)return;await W(()=>db.doc('dreams/'+x.id).update({agree:{[me]:!(x.agree||{})[me]}}));return}
 if(d.dreal){const x=S.dreams.find(z=>z.id===d.dreal);if(!x)return;if(!x.real)hearts(12);await W(()=>db.doc('dreams/'+x.id).update({real:!x.real}));return}
 if(d.ddel){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tap again to delete';return}await W(()=>db.doc('dreams/'+d.ddel).delete());return}
 if(d.kans){const g=S.games.know;if(!g||g.setter!==me||g.ans>=0)return;gset('know',()=>db.doc('games/know').update({ans:+d.kans}));return}
 if(d.kguess){const g=S.games.know;if(!g||g.setter===me||g.ans<0||g.guess>=0)return;const i=+d.kguess,s={...(g.s||{})};if(i===g.ans){s[me]=(Number(s[me])||0)+1;hearts(10)}gset('know',()=>db.doc('games/know').set({...g,guess:i,s}));return}
 if(d.tpick){const g=S.games.ttal;if(!g||g.setter===me||g.pick>=0)return;const i=+d.tpick,sc={...(g.sc||{})};const w=i===g.lie?me:g.setter;sc[w]=(Number(sc[w])||0)+1;if(i===g.lie)hearts(8);gset('ttal',()=>db.doc('games/ttal').set({...g,pick:i,sc}));return}
 if(d.spgo){t.disabled=true;B.switchTo&&B.switchTo(d.spgo);return}
 if('spadd' in d){closeOv();B.addSpace&&B.addSpace();return}
 if('whatsnew' in d){showNew(true);return}
});
document.addEventListener('submit',async e=>{const id=e.target.id;if(id!=='tf'&&id!=='sf')return;e.preventDefault();
 if(id==='tf'){const s=[0,1,2].map(i=>$('#t'+i).value.trim());if(s.some(x=>!x))return;const lie=+(document.querySelector('input[name=tl]:checked')?.value??2);const sc=S.games.ttal?.sc||{};document.activeElement?.blur();
  gset('ttal',()=>db.doc('games/ttal').set({setter:me,s,lie,pick:-1,sc,at:Date.now()}));return}
 const g=S.games.story,t=$('#sl').value.trim();if(!g||!t)return;const L=g.lines||[];if(L.length>=10||(L.length&&L[L.length-1].by===me))return;document.activeElement?.blur();
 gset('story',()=>db.doc('games/story').set({...g,lines:[...L,{by:me,t}],at:Date.now()}))});
$('#pf')?.addEventListener('submit',async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;if(await addPlan()){e.target.reset();$('#prem').checked=true;toast(DATEW()==="date"?"Date saved":"Hangout saved");hearts(6)}if(b)b.disabled=false});
$('#wspin')?.addEventListener('click',spinWheel);
$('#vbtn')?.addEventListener('click',()=>{if(vrec&&vrec.state==='recording')vrec.stop();else vstart()});
$('#vdel')?.addEventListener('click',vclear);
$('#df')?.addEventListener('submit',async e=>{e.preventDefault();const text=$('#dtx').value.trim();if(!text)return;const b=e.submitter;if(b)b.disabled=true;
 let img='';const f=$('#dfile').files[0];if(f){try{img=await shrink(f,640,90000)||''}catch(_){}}
 if(await W(()=>db.collection('dreams').add({text,cat:$('#dcat').value,img,by:me,at:Date.now(),agree:{},real:false}))){e.target.reset();$('#dfn').textContent='Add a photo (optional)';toast('Daydream added');hearts(6)}if(b)b.disabled=false});
$('#dfile')?.addEventListener('change',e=>{$('#dfn').textContent=e.target.files[0]?e.target.files[0].name:'Add a photo (optional)'});
$('#spb')?.addEventListener('click',openSpaces);

/* boot */
rMoodGrid();route();renderAll();rWheel();$('#pdate').min=ymd(new Date());
(async()=>{const isClaude=()=>!!window.US_DEMO||(window.claude&&typeof window.claude.use==='function');
 const cfg=window.US_CONFIG,ready=cfg&&cfg.firebase&&cfg.firebase.apiKey&&!/PASTE/.test(cfg.firebase.apiKey);
 // Inside Claude the runtime can appear a moment after load; only wait when no Firebase settings exist.
 for(let i=0;i<8&&!isClaude()&&!ready;i++)await new Promise(r=>setTimeout(r,200));
 isClaude()?bootClaude():bootFirebase()})();
/* space controls in the Us tab */
$('#sinv')?.addEventListener('click',()=>B.shareInvite&&B.shareInvite());
$('#skind')?.addEventListener('change',e=>B.setKind&&B.setKind(e.target.value));
$('#sleave')?.addEventListener('click',e=>{const b=e.currentTarget;if(!B.leave)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to leave';setTimeout(()=>{delete b.dataset.sure;b.textContent='Leave this space'},4000);return}B.leave()});
}
