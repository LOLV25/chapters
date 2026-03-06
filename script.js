const PHONE = '593979787133';
const CHAPTERS = 6;
let depth = 0;
let choices_log = [];

const SCENES = {
  c1:{chapter:'Capítulo 1',title:'La invitación misteriosa',icon:'💌',art:'💌 🌙 ✨',artBg:'linear-gradient(135deg,#0d0420,#1c0a30)',overlay:'rgba(18,4,35,.5)',
    text:`Es una noche tranquila cuando <em>Niurka</em> recibe un mensaje: <span class="gold">"Sal esta noche. Hay algo bajo las estrellas que es tuyo."</span>\n\nNo hay nombre. Solo esas palabras y un corazón.\n\n¿Qué siente ella al leerlo?`,
    choices:[
      {icon:'🦋',text:'Una emoción inexplicable... y decide ir sin dudar.',next:'c2a',label:'Sintió mariposas y fue sin dudar'},
      {icon:'🌹',text:'Sonríe sola, porque sabe exactamente quién es.',next:'c2b',label:'Sonrió porque supo quién era desde el inicio'},
    ]},

  c2a:{chapter:'Capítulo 2',title:'El camino de pétalos',icon:'🌸',art:'🌸 🕯️ 🌹',artBg:'linear-gradient(135deg,#1a0828,#2c1040)',overlay:'rgba(35,8,55,.45)',
    text:`Afuera encuentra un camino de <em>pétalos de rosas rojas</em> iluminado por velas. Cada pétalo un pensamiento. Cada vela una promesa.\n\nAl final del camino, una figura de espaldas mira las estrellas. Esperándola. Sin apuro.\n\nElla...`,
    choices:[
      {icon:'👣',text:'Camina despacio, saboreando cada paso.',next:'c3a',label:'Caminó despacio saboreando el momento'},
      {icon:'💃',text:'Acelera porque el corazón ya no aguanta.',next:'c3b',label:'Aceleró porque el corazón no aguantaba'},
    ]},

  c2b:{chapter:'Capítulo 2',title:'Bajo la misma luna',icon:'🌕',art:'🌕 ✨ 🌹',artBg:'linear-gradient(135deg,#10071e,#1e1035)',overlay:'rgba(16,7,30,.5)',
    text:`Sale y encuentra el cielo más bonito que ha visto. Estrellas por todas partes. Y en el jardín, <em>Luis</em> con una rosa, mirando hacia arriba como si le preguntara algo al universo.\n\nAl escuchar sus pasos, voltea. Y la mira con esa mirada que <span class="gold">lo dice todo sin decir nada.</span>\n\n¿Qué hace Niurka?`,
    choices:[
      {icon:'👀',text:'Lo mira a los ojos y se queda quieta un momento.',next:'c3a',label:'Lo miró a los ojos y se quedó quieta'},
      {icon:'😊',text:'Sonríe y dice bajito: "Sabía que eras tú."',next:'c3c',label:'Sonrió y dijo que sabía que era él'},
    ]},

  c3a:{chapter:'Capítulo 3',title:'El primer momento juntos',icon:'🌟',art:'🌟 🌙 💫',artBg:'linear-gradient(135deg,#150820,#251035)',overlay:'rgba(22,8,32,.48)',
    text:`Se encuentran los dos bajo el mismo cielo. Luis le extiende la rosa y dice: <span class="gold">"Esta noche la preparé solo para ti, corazón."</span>\n\nEl aire huele a flores y a algo nuevo. A algo que estaba guardado hace años y hoy por fin salió.\n\nElla recibe la rosa y...`,
    choices:[
      {icon:'🌹',text:'La huele despacio y cierra los ojos un segundo.',next:'c4a',label:'La olió despacio y cerró los ojos un segundo'},
      {icon:'💬',text:'Le pregunta: "¿Por qué tanto detalle para mí?"',next:'c4b',label:'Le preguntó por qué tanto detalle para ella'},
    ]},

  c3b:{chapter:'Capítulo 3',title:'El corazón que manda',icon:'💕',art:'💕 🌹 ✨',artBg:'linear-gradient(135deg,#1e0818,#30102a)',overlay:'rgba(30,8,24,.48)',
    text:`Llega hasta él casi sin aliento y Luis sonríe al verla llegar así, con esa energía que solo <em>Niurka</em> tiene. Le entrega una rosa y dice bajito: <span class="gold">"Gracias por venir."</span>\n\nComo si ella le hiciera un favor a él. Como si solo estar ahí ya fuera un regalo.\n\n¿Cómo responde?`,
    choices:[
      {icon:'🤗',text:'"Aquí estoy." — y lo abraza sin más.',next:'c4a',label:'Le dijo "Aquí estoy" y lo abrazó'},
      {icon:'💋',text:'Le dedica la sonrisa más bonita que tiene.',next:'c4c',label:'Le dedicó su sonrisa más bonita'},
    ]},

  c3c:{chapter:'Capítulo 3',title:'Lo que siempre supo',icon:'🔮',art:'🔮 🌙 🌸',artBg:'linear-gradient(135deg,#0e0820,#1a1030)',overlay:'rgba(14,8,32,.5)',
    text:`Luis se ríe suave al escucharla. "¿Tan obvio soy?" le dice. Y ella asiente con esa sonrisa que lo desarma completamente.\n\nHay algo cómodo entre ellos. Algo de <em>años de conocerse</em>, de momentos compartidos. Pero esta noche se siente diferente. <span class="gold">Se siente a propósito.</span>\n\nSe sientan juntos a ver las estrellas y...`,
    choices:[
      {icon:'⭐',text:'Ella señala una estrella: "Esa es la mía."',next:'c4b',label:'Señaló una estrella y dijo que era la suya'},
      {icon:'😄',text:'Empiezan a recordar cuando se conocieron.',next:'c4c',label:'Empezaron a recordar cuando se conocieron'},
    ]},

  c4a:{chapter:'Capítulo 4',title:'El silencio que enamora',icon:'🤫',art:'🌌 ✨ 🌹',artBg:'linear-gradient(135deg,#08051a,#14102e)',overlay:'rgba(8,5,26,.52)',
    text:`Hay un silencio entre ellos que no incomoda. De esos que solo se logran con alguien de verdad.\n\nLuis la mira de reojo y piensa que nunca había visto algo tan bonito como <em>Niurka</em> bajo las estrellas.\n\nElla, sin mirarlo, dice bajito: <span class="gold">"Me alegra haber salido esta noche."</span>\n\nÉl respira y...`,
    choices:[
      {icon:'🎵',text:'Pone la canción favorita de ella desde su teléfono.',next:'c5a',label:'Puso su canción favorita para ella'},
      {icon:'💬',text:'Le confiesa: "Yo llevaba tiempo queriendo hacer esto."',next:'c5b',label:'Le confesó que llevaba tiempo queriendo ese momento'},
    ]},

  c4b:{chapter:'Capítulo 4',title:'La respuesta más honesta',icon:'💎',art:'💎 🌙 💛',artBg:'linear-gradient(135deg,#12081e,#201530)',overlay:'rgba(18,8,30,.5)',
    text:`Luis la mira a los ojos y le dice: <span class="gold">"Porque tú mereces esto y mucho más, Niurka. Siempre lo has merecido."</span>\n\nElla no sabe qué responder. Nadie le había dicho algo así con esa calma. <em>Sin pedir nada a cambio.</em>\n\n¿Qué siente ella en ese momento?`,
    choices:[
      {icon:'🥺',text:'Algo se mueve por dentro que no sabía que existía.',next:'c5b',label:'Sintió algo moverse por dentro que no conocía'},
      {icon:'💛',text:'Siente que lo conoce de antes... y confía en él.',next:'c5c',label:'Sintió que confiaba en él desde siempre'},
    ]},

  c4c:{chapter:'Capítulo 4',title:'La noche que los recuerda',icon:'📷',art:'📷 😄 🌹',artBg:'linear-gradient(135deg,#1a0c20,#2a1535)',overlay:'rgba(26,12,32,.48)',
    text:`Entre risas recuerdan cuando se vieron por primera vez. Cuánto han cambiado. Cuánto también <em>siguen siendo los mismos.</em>\n\nLuis pregunta de repente: <span class="gold">"Si te hubiera dicho antes lo que sentía... ¿qué me habrías dicho?"</span>\n\nNiurka lo piensa un segundo y...`,
    choices:[
      {icon:'😏',text:'"Que me lo dijeras más seguido." — y se ríe.',next:'c5c',label:'Le dijo riendo que se lo dijera más seguido'},
      {icon:'🌸',text:'Se queda en silencio... pero le toma la mano.',next:'c5a',label:'Se quedó en silencio y le tomó la mano'},
    ]},

  c5a:{chapter:'Capítulo 5',title:'La canción que lo dice todo',icon:'🎵',art:'🎵 💃 🌙',artBg:'linear-gradient(135deg,#1a0820,#2e1235)',overlay:'rgba(26,8,32,.5)',
    text:`La canción suena entre los dos. Es <em>esa</em> canción. La que <em>Niurka</em> siempre cantaba. La que Luis guardó sin que ella lo supiera.\n\n<span class="gold">"¿Bailamos?"</span> — le dice él, extendiendo la mano.\n\nSolo los dos. Las estrellas. La noche.\n\n¿Qué hace ella?`,
    choices:[
      {icon:'💃',text:'Toma su mano y bailan pegaditos bajo el cielo.',next:'c6',label:'Tomó su mano y bailaron bajo las estrellas'},
      {icon:'🌹',text:'Le dice: "Primero dime algo bonito."',next:'c6',label:'Le pidió que le dijera algo bonito primero'},
    ]},

  c5b:{chapter:'Capítulo 5',title:'Lo que estaba guardado',icon:'💌',art:'💌 ✨ 🌟',artBg:'linear-gradient(135deg,#100620,#1e1030)',overlay:'rgba(16,6,32,.5)',
    text:`Luis saca del bolsillo un papelito doblado. <em>"Escribí esto hace días y no sabía si dártelo."</em>\n\nElla lo toma con cuidado, como algo frágil. Lo desdobla.\n\n<span class="gold">"Eres de esas personas que uno no olvida aunque quiera. Y yo ya no quiero olvidarte."</span>\n\nElla lo lee dos veces. Al levantar los ojos...`,
    choices:[
      {icon:'💞',text:'Lo mira y siente que esta noche lo cambia todo.',next:'c6',label:'Lo miró sintiendo que esa noche lo cambiaba todo'},
      {icon:'🤗',text:'Lo abraza fuerte sin decir nada.',next:'c6',label:'Lo abrazó fuerte sin decir ninguna palabra'},
    ]},

  c5c:{chapter:'Capítulo 5',title:'La confianza de años',icon:'🤝',art:'🤝 🌙 💛',artBg:'linear-gradient(135deg,#0e0a1e,#1c1830)',overlay:'rgba(14,10,30,.5)',
    text:`Hay algo que solo da el tiempo. <em>Niurka sabe que con Luis puede ser ella misma.</em> Sin pretender. Sin apuros.\n\nSe quedan viendo el cielo juntos. Hasta que él dice: <span class="gold">"Me alegra mucho que te hayas dado esta oportunidad."</span>\n\nElla...`,
    choices:[
      {icon:'⭐',text:'Le dice suavemente: "A mí también me alegra."',next:'c6',label:'Le dijo que a ella también le alegraba'},
      {icon:'🌸',text:'Recuesta la cabeza en su hombro suavemente.',next:'c6',label:'Recosteó la cabeza en su hombro'},
    ]},

  c6:{chapter:'Capítulo 6',title:'El momento más bonito',icon:'🌹',art:'🌙 🌹 ✨',artBg:'linear-gradient(135deg,#1a0820,#2e1035)',overlay:'rgba(26,8,32,.5)',
    text:`La noche llega a su punto más bonito. Las estrellas parecen más cerca. La música sigue sonando bajito.\n\nLuis se voltea hacia <em>Niurka</em> y saca un papel. Respira hondo.\n\n<span class="gold">"Te escribí algo. ¿Me dejas leértelo?"</span>\n\nElla asiente con esa sonrisa que a él le desordena todo.\n\nY él empieza a leer...`,
    choices:[
      {icon:'📜',text:'Ella cierra los ojos para escuchar mejor.',next:'ENDING',label:'Cerró los ojos para escuchar la carta con el corazón'},
      {icon:'💛',text:'Lo mira fijamente mientras lee, sin parpadear.',next:'ENDING',label:'Lo miró fijamente mientras leía, sin parpadear'},
    ]},
};

// Starfield
const canvas=document.getElementById('bg-canvas'),ctx=canvas.getContext('2d');
let W,H;
function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
resize();window.addEventListener('resize',resize);
const DOTS=Array.from({length:160},()=>({x:Math.random()*2000,y:Math.random()*2000,r:Math.random()*1.3+.2,a:Math.random(),da:(Math.random()-.5)*.006,vy:Math.random()*.07}));
function drawBg(){ctx.clearRect(0,0,W,H);DOTS.forEach(d=>{d.a+=d.da;if(d.a<0||d.a>1)d.da*=-1;d.y=(d.y+d.vy+H)%H;ctx.beginPath();ctx.arc(d.x%W,d.y,d.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,200,225,${d.a*.5})`;ctx.fill();});requestAnimationFrame(drawBg);}
drawBg();

function startStory(){
  document.getElementById('title-screen').style.display='none';
  document.getElementById('story-screen').style.display='block';
  buildProgress();
  showScene('c1');
}

function buildProgress(){
  const pd=document.getElementById('progressDots');pd.innerHTML='';
  for(let i=0;i<CHAPTERS;i++){const d=document.createElement('div');d.className='pdot'+(i===0?' active':'');d.id='pdot'+i;pd.appendChild(d);}
}

function updateProgress(d){
  for(let i=0;i<CHAPTERS;i++){const el=document.getElementById('pdot'+i);if(!el)continue;el.className='pdot'+(i<d?'done':i===d?'active':'');}
}

function showScene(key){
  if(key==='ENDING'){showEnding();return;}
  const s=SCENES[key];if(!s)return;
  const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),700);
  document.getElementById('sceneOverlay').style.background=s.overlay||'transparent';
  document.getElementById('sceneIcon').textContent=s.icon;
  document.getElementById('chapterLabel').textContent=s.chapter;
  document.getElementById('chapterTitle').textContent=s.title;
  const art=document.getElementById('sceneArt');art.textContent=s.art;art.style.background=s.artBg;
  document.getElementById('storyText').innerHTML=s.text.replace(/\n\n/g,'<br><br>');
  const cc=document.getElementById('choicesContainer');cc.innerHTML='';
  s.choices.forEach(c=>{
    const btn=document.createElement('button');
    btn.className='choice-btn';
    btn.innerHTML=`<span class="choice-icon">${c.icon}</span><span>${c.text}</span>`;
    btn.onclick=()=>{choices_log.push({chapter:s.chapter,label:c.label});depth++;updateProgress(depth);showScene(c.next);};
    cc.appendChild(btn);
  });
  window.scrollTo({top:0,behavior:'smooth'});
}

function showEnding(){
  document.getElementById('story-screen').style.display='none';
  document.getElementById('ending-screen').style.display='block';
  document.getElementById('sceneOverlay').style.background='rgba(26,8,32,.5)';
  updateProgress(CHAPTERS);

  const list=document.getElementById('decisionsList');list.innerHTML='';
  choices_log.forEach((c,i)=>{
    const d=document.createElement('div');d.className='decision-item';
    d.innerHTML=`<span>${c.chapter}:</span> ${c.label}`;
    list.appendChild(d);
  });

  for(let i=0;i<18;i++){
    const p=document.createElement('div');
    p.style.cssText=`position:fixed;pointer-events:none;z-index:400;font-size:1.3rem;left:${Math.random()*100}%;top:${Math.random()*40}%;animation:fadeUp 1.2s ease ${Math.random()*.8}s both;`;
    p.textContent=['🌙','✨','🌹','💕','🌸','💫','⭐'][Math.floor(Math.random()*7)];
    document.body.appendChild(p);setTimeout(()=>p.remove(),2500);
  }
  window.scrollTo({top:0,behavior:'smooth'});
}

function sendWhatsApp(){
  let msg='🌙✨ *Jugué nuestra historia* ✨🌙\n\n';
  msg+='📖 *Mis decisiones fueron:*\n\n';
  choices_log.forEach((c,i)=>{msg+=`${i+1}. *${c.chapter}:*\n_${c.label}_\n\n`;});
  msg+='🌹 _¡Así decidí yo esta noche, Luis!_ 💛';
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,'_blank');
}

function replay(){
  depth=0;choices_log=[];
  document.getElementById('ending-screen').style.display='none';
  document.getElementById('story-screen').style.display='none';
  document.getElementById('title-screen').style.display='block';
  document.getElementById('sceneOverlay').style.background='transparent';
}

const aud=document.getElementById('aud'),mpBtn=document.getElementById('mpBtn');
const mpBars=document.querySelectorAll('.mp-bar');let mOn=false;
function toggleM(){if(!mOn){aud.play().then(()=>{mOn=true;mpBtn.textContent='⏸';mpBars.forEach(b=>b.classList.add('on'));}).catch(()=>{});}else{aud.pause();mOn=false;mpBtn.textContent='▶';mpBars.forEach(b=>b.classList.remove('on'));}}
