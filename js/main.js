(function(){
/* Isi kontakmu di sini. Email dan LinkedIn opsional: kalau kosong, tidak ditampilkan. */
var K={email:'',github:'kyro-dev-code',linkedin:''};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* three.js: logo Kyro Dev sebagai kartu holografik di splash */
function startKnot(host){
var src=document.querySelector('.logo-img').src;
try{
var r=new THREE.WebGLRenderer({antialias:true,alpha:true});
r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
host.appendChild(r.domElement);
var w=host.clientWidth||144;r.setSize(w,w,false);
var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.z=4.6;
var run=true,geo=new THREE.CircleGeometry(1,96),mat=null,mesh=null;
var tex=new THREE.TextureLoader().load(src,function(){if(run)go();},undefined,function(){host.innerHTML='<img src="'+src+'" alt="" style="width:100%;height:100%;border-radius:50%">';});
tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;
mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{tex:{value:tex},uT:{value:0}},
vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec2 vUv;uniform sampler2D tex;uniform float uT;void main(){vec4 t=texture2D(tex,vUv);'+
'vec3 h=.5+.5*cos(6.28318*(vUv.x*.9+vUv.y*.5+uT*.12+vec3(0.,.33,.67)));'+
'float s=exp(-pow((vUv.x*.7+vUv.y*.3-mod(uT*.4,2.2)+.6)*7.,2.));'+
'gl_FragColor=vec4(t.rgb+h*.14+s*.4,1.);}'});
function go(){mesh=new THREE.Mesh(geo,mat);sc.add(mesh);
function f(now){if(!run)return;var t=now/1000;mat.uniforms.uT.value=.3;
mesh.rotation.y=reduce?0:Math.sin(t*1.1)*.5;mesh.rotation.x=reduce?0:Math.sin(t*.7)*.12;
r.render(sc,cam);if(!reduce)requestAnimationFrame(f);}
requestAnimationFrame(f);}
return function(){run=false;geo.dispose();mat.dispose();tex.dispose();r.dispose();};
}catch(e){host.innerHTML='<img src="'+src+'" alt="" style="width:100%;height:100%;border-radius:50%">';return function(){};}
}

/* pengetik terminal */
async function typeTo(el,txt,ms,w){for(var i=0;i<txt.length;i++){el.textContent+=txt.charAt(i);await w(ms+Math.random()*ms*.6);}}
function wait(ms){return new Promise(function(r){setTimeout(r,ms);});}

/* terminal hero: mengetik sendiri terus-menerus */
var ht=document.getElementById('ht'),vis=true,heroOn=false;
new IntersectionObserver(function(en){vis=en[0].isIntersecting;}).observe(ht);
var HS=[['whoami',['kyro-dev · web developer pemula']],
['cat belajar.txt',['selesai: html css js svg','selesai: three.js git github','lanjut : framework & bahasa besar']],
['ls proyek/',['portofolio/  kalkulator-cicilan/','daftar-tugas/']],
['git log --oneline -3',['a1f3c9e menambah splash terminal','7bd20e4 shader three.js pertama','c04a8d1 lengkung pelangi svg']],
['echo "ayo kolaborasi"',['ayo kolaborasi']]];
function hprompt(cur){var x=document.createElement('div');x.innerHTML='<span class="pr">kyro@macbook ~ %</span> <span></span>'+(cur?'<span class="cur"></span>':'');ht.appendChild(x);ht.scrollTop=ht.scrollHeight;return x;}
function hout(t){var x=document.createElement('div');x.textContent=t;ht.appendChild(x);ht.scrollTop=ht.scrollHeight;}
async function gate(){while(!vis||document.hidden){await wait(250);}}
async function pause(ms){await gate();await wait(ms);}
async function heroLoop(){
while(true){
ht.textContent='';
for(var i=0;i<HS.length;i++){
var p=hprompt(true);
await typeTo(p.children[1],HS[i][0],55,pause);
await pause(250);
p.querySelector('.cur').remove();
for(var k=0;k<HS[i][1].length;k++){hout(HS[i][1][k]);await pause(220);}
await pause(1000);
}
hprompt(true);await pause(2200);
}}
function startHero(){
if(heroOn)return;heroOn=true;
if(reduce){HS.forEach(function(h){var p=hprompt(false);p.children[1].textContent=h[0];h[1].forEach(hout);});return;}
heroLoop();
}

/* terminal tentang: berganti-ganti teks terus-menerus */
var at=document.getElementById('at'),abVis=false,abOn=false;
var AB=[
['cat tentang.txt',['Kyro Dev, web developer pemula.','Baru mulai belajar jadi developer.','Halaman ini isinya hasil latihan','dan catatan belajar saya.']],
['neofetch',['kyro@macbook','------------','role   : web developer pemula','dasar  : html css js svg three.js','style  : retro 70s x holografik','status : lanjut ke framework besar']],
['cat target.txt',['tiap minggu, selesaikan satu hal','kecil lalu tulis apa yang dipelajari.']],
['cat stack.txt',['html  : kerangka halaman','css   : warna, layout, animasi','js    : bikin halaman bergerak','svg   : gambar yang tetap tajam','three : objek 3D di browser']],
['ls selesai/',['html/  css/  javascript/','svg/  three.js/  git/']],
['ls lanjut/',['react/  next.js/  laravel/','typescript/  python/  java/']],
['cat kebiasaan.txt',['1. coding sedikit tiap hari','2. catat error yang ketemu','3. selesaikan proyek kecil dulu','4. minta masukan dari orang lain']],
['git status',['On branch belajar','Changes not staged for commit:','  modified: portofolio.html','  modified: terminal.js']],
['cat pelajaran.txt',['baca pesan error sampai habis','satu masalah, satu commit','tanya setelah mencoba sendiri']],
['ls proyek/',['portofolio/  kalkulator-cicilan/','daftar-tugas/']],
['cat rencana.txt',['bulan ini   : rapikan portofolio','bulan depan : mulai belajar react','nanti       : bahasa & framework besar']],
['fortune',['Bug itu guru yang galak,','tapi selalu jujur.']],
['cat motto.txt',['code · build · innovate']],
['cat pesan.txt',['ada ide proyek kecil atau magang?','kirim pesan lewat form di bawah.']],
['echo "terima kasih sudah mampir"',['terima kasih sudah mampir']]];
function aprompt(cur){var x=document.createElement('div');x.innerHTML='<span class="pr">kyro@macbook ~ %</span> <span></span>'+(cur?'<span class="cur"></span>':'');at.appendChild(x);return x;}
function aout(t){var x=document.createElement('div');x.textContent=t;at.appendChild(x);}
async function apause(ms){while(!abVis||document.hidden){await wait(250);}await wait(ms);}
function checkAbout(){
if(!abVis||abOn||!document.body.classList.contains('ready'))return;abOn=true;
if(reduce){AB.slice(0,5).forEach(function(h){var p=aprompt(false);p.children[1].textContent=h[0];h[1].forEach(aout);});return;}
(async function(){
while(true){
for(var i=0;i<AB.length;i++){
at.textContent='';
var p=aprompt(true);
await typeTo(p.children[1],AB[i][0],90,apause);await apause(500);
p.querySelector('.cur').remove();
for(var k=0;k<AB[i][1].length;k++){aout(AB[i][1][k]);await apause(450);}
aprompt(true);
await apause(3500+AB[i][1].length*900);
}}
})();}
new IntersectionObserver(function(en){abVis=en[0].isIntersecting;checkAbout();},{threshold:.2}).observe(at);

/* splash terminal macOS */
var sp=document.getElementById('splash'),tb=document.getElementById('tb'),done=false,seen=false,stopKnot=function(){};
try{if(sessionStorage.getItem('kd'))seen=true;else sessionStorage.setItem('kd','1');}catch(e){}
function end(now){if(done)return;done=true;document.body.classList.remove('splashing');document.body.classList.add('ready');startHero();checkAbout();
if(now||reduce){stopKnot();sp.remove();return;}
sp.classList.add('out');setTimeout(function(){stopKnot();sp.remove();},600);}
document.getElementById('skip').addEventListener('click',function(){end(false);});
function sleep(ms){return new Promise(function(res,rej){setTimeout(function(){if(done)rej(0);else res();},ms);});}
function line(h){var x=document.createElement('div');x.innerHTML=h;tb.appendChild(x);tb.scrollTop=tb.scrollHeight;return x;}
function bar(n){return '['+'█'.repeat(n)+'░'.repeat(20-n)+'] '+n*5+'%';}
var spin='⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';
function spinStep(txt,ms){return new Promise(function(res,rej){var row=line('<span class="hi">'+spin.charAt(0)+'</span> '+txt),f=0,iv=setInterval(function(){f=(f+1)%spin.length;row.firstChild.textContent=spin.charAt(f);},80);
setTimeout(function(){clearInterval(iv);if(done){rej(0);return;}row.innerHTML='<span class="ok">✓</span> '+txt;res();},ms);});}
function sprompt(){return line('<span class="pr">kyro@macbook ~ %</span> <span></span><span class="cur"></span>');}
if(seen){end(true);}
else if(reduce){
stopKnot=startKnot(document.getElementById('sk'));
line('<span class="dim">Last login di ttys001</span>');line('<span class="hi">KYRO DEV</span> <span class="dim">v1.0</span>');
line('<span class="ok">✓</span> html, css, js, svg, three.js siap');line(bar(20));line('<span class="ok">Selesai.</span>');
setTimeout(function(){end(false);},700);
}else{
stopKnot=startKnot(document.getElementById('sk'));
var d=new Date().toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'});
(async function(){
line('<span class="dim">Last login: '+d+' on ttys001</span>');
await sleep(600);
var p=sprompt();
await typeTo(p.children[1],'./boot-portfolio.sh',40,sleep);
p.querySelector('.cur').remove();
await sleep(400);
line('<span class="hi">KYRO DEV</span> <span class="dim">v1.0 — portofolio retro 70s</span>');
await sleep(400);
var steps=['memuat html','memuat css','memuat javascript','menggambar svg','menyalakan three.js','memanaskan foil holografik','menyiapkan terminal'];
for(var i=0;i<steps.length;i++){await spinStep(steps[i],600);}
var pg=line('');
for(var n=0;n<=20;n++){pg.textContent=bar(n)+'  menyusun halaman';await sleep(80);}
await sleep(200);
line('<span class="ok">Selesai.</span> <span class="dim">halaman siap dibuka</span>');
await sleep(400);
var w=sprompt();
await typeTo(w.children[1],'open portofolio',40,sleep);
await sleep(700);
end(false);
})().catch(function(){});
}

/* dock liquid glass */
(function(){
var dock=document.getElementById('dock'),bub=dock.querySelector('.bub'),items=[].slice.call(dock.querySelectorAll('a')),cur=null;
function place(k,anim){
var it=items.filter(function(a){return a.dataset.k===k;})[0];
if(!it||cur===it)return;
items.forEach(function(a){a.removeAttribute('aria-current');});
it.setAttribute('aria-current','true');cur=it;
bub.style.width=it.offsetWidth+'px';bub.style.transform='translateX('+it.offsetLeft+'px)';
}
var ids=['tentang','proyek','log','skill','kontak'],map={tentang:'tentang',proyek:'proyek',log:'log',skill:'log',kontak:'kontak'};
function spy(){
var k='atas',y=window.innerHeight*.45;
ids.forEach(function(id){var e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<=y)k=map[id];});
if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)k='kontak';
place(k,true);
}
function redo(){var c=cur;cur=null;if(c)place(c.dataset.k,false);}
var tick=false;
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;spy();});}},{passive:true});
window.addEventListener('resize',redo);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(redo);
place('atas',false);spy();
})();

/* pilihan UI: default atau liquid glass */
(function(){
var root=document.documentElement,btns=[].slice.call(document.querySelectorAll('.uis button'));
function setUI(u,save){
if(u==='glass')root.setAttribute('data-ui','glass');else root.removeAttribute('data-ui');
btns.forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.mode==='glass')===(u==='glass')));});
if(save){try{localStorage.setItem('kd-ui',u);}catch(e){}}
}
btns.forEach(function(b){b.addEventListener('click',function(){setUI(b.dataset.mode,true);});});
setUI(root.getAttribute('data-ui')==='glass'?'glass':'default',false);
})();

/* kontak */
var soc=document.getElementById('soc'),any=false;
function lnk(t,h){var a=document.createElement('a');a.textContent=t;a.href=h;a.rel='noopener';soc.appendChild(a);any=true;}
if(K.email)lnk('Email','mailto:'+K.email);
if(K.github)lnk('GitHub','https://github.com/'+K.github);
if(K.linkedin)lnk('LinkedIn','https://www.linkedin.com/in/'+K.linkedin);
if(!any)soc.textContent='Tautan kontak belum diisi.';
var o=document.getElementById('ok');
document.getElementById('kirim').addEventListener('click',function(){
var n=document.getElementById('n').value.trim(),e=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim(),j=document.getElementById('j').value;
if(!n||e.indexOf('@')<1){o.textContent='Isi nama dan email yang valid dulu.';o.style.color='var(--orange)';return;}
o.style.color='';
if(!K.email){o.textContent='Alamat email tujuan belum diisi di kode (objek K), jadi pesan belum bisa dikirim.';return;}
o.textContent='Membuka aplikasi email kamu…';
location.href='mailto:'+K.email+'?subject='+encodeURIComponent('['+j+'] dari '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+e+')');});
})();
