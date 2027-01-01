/* CONFIG: ubah di sini.
   foto.src: isi nama file (mis. "foto1.jpg") atau data URI supaya
   foto ikut terlihat oleh penerima. */
const CONFIG={
foto:[{src:"images/foto1.jpg"},{src:"images/foto2.jpg"},{src:"images/foto3.jpg"},{src:"images/foto4.jpg"},{src:"images/foto5.jpg"}],
surat:[
"Saaayaaaang, SELAMAAAT TAHUN BARUUU YAAA! 🤍🫶🏻🫰🏻\n\nMakasihh sudaa mauu masiih bareng-bareng sama abang sampai sekarang. Aku bawaa kamu ke 2027 yaaakk!",
"Ohhh iyaaa, maafin semua kesalahan abang yaa di tahun ini, mulai dari yang besar sampai yang kecil. Makasih juga buat semua kebaikan dede, kesabaran dede, dan kesetiaan dede selama ini.",
"Walaupun kita kenal di pertengahan tahun, semoga kita bisa terus sama-sama, dari tahun ke tahun yaaa.",
"Oh iyaaaa, kamu tetap jadi dede kecil yang abang kenal yaaaa. Kuat-kuat kamunyaaa! Dunia ini kan nggak selalu lembut, kamu harus bisa jadi perempuan yang kuat, tapi tetap punya kesabaran seluas samudra.",
"Semoga di tahun-tahun berikutnya, kita masih saling sayang yaaa, adeee. 🫶🏻 Walaupun kita jarang berjumpa, kita harus selalu menjaga komunikasi yaaaa. Kalau ada waktu, kita call-an.",
"Kayaknya itu aja deeeh. Pokoknya, makasih banyak buat tahun ini yaaakk. Makasih sudah menjadi bagian dari cerita abang di tahun ini.",
"Sekali lagi...\n\nSELAMAAAT TAHUN BARUUU YAAA, SAYAAANGG KUUUU! 🤍🫶🏻"]};

const $=s=>document.querySelector(s);
let simpan={};try{simpan=JSON.parse(localStorage.getItem('foto'))||{}}catch(e){}
let aktif=0,n=0;
const tali=$('#tali');
let baris;
const kartu=CONFIG.foto.map((f,i)=>{
 if(i%3==0){baris=document.createElement('div');baris.className='jemur'+(i?' dua':'');baris.innerHTML='<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M0 8Q50 40 100 8"/></svg>';tali.append(baris)}
 const b=document.createElement('button');b.className='foto';b.innerHTML='<i></i>';b.setAttribute('aria-label','Foto '+(i+1));baris.append(b);
 b.onclick=()=>{aktif=i;const s=simpan[i]||f.src;if(s){$('#besar img').src=s;$('#besar').style.display='flex'}else $('#pilih').click()};
 return b});
function pasang(){kartu.forEach((b,i)=>{const s=simpan[i]||CONFIG.foto[i].src,k=b.firstChild;k.style.backgroundImage=s?`url("${s}")`:'';k.textContent=s?'':'+ foto'})}
$('#pilih').onchange=e=>{const file=e.target.files[0];if(!file)return;const img=new Image();img.onload=()=>{const r=Math.min(1,800/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);simpan[aktif]=c.toDataURL('image/jpeg',.75);try{localStorage.setItem('foto',JSON.stringify(simpan))}catch(x){}pasang();$('#besar').style.display='none';URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(file);e.target.value=''};
$('#ganti').onclick=()=>$('#pilih').click();
$('#tutup').onclick=()=>$('#besar').style.display='none';

const akhir=CONFIG.surat.length-1,p=$('#surat p');
function tampil(d){const b=Math.max(0,Math.min(akhir,n+d));if(d&&b==n)return;n=b;p.textContent=CONFIG.surat[n];$('#surat').style.setProperty('--arah',d<0?'-24px':'24px');p.classList.remove('masuk');void p.offsetWidth;p.classList.add('masuk');$('#hal').textContent=`${n+1} dari ${akhir+1}`;$('#mundur').disabled=!n;$('#maju').disabled=n==akhir;if(n==akhir)ledak(innerWidth/2,innerHeight*.3)}
$('#maju').onclick=()=>tampil(1);$('#mundur').onclick=()=>tampil(-1);
let x0=null,geser=false;const s=$('#surat');
s.onpointerdown=e=>{x0=e.clientX;geser=false};
s.onpointerup=e=>{const d=e.clientX-x0;if(Math.abs(d)>40){geser=true;tampil(d<0?1:-1)}};
s.onclick=()=>{if(!geser)tampil(1)};
document.onkeydown=e=>{if(e.key=='ArrowRight')tampil(1);if(e.key=='ArrowLeft')tampil(-1)};

const cv=$('canvas'),g=cv.getContext('2d');let titik=[],jalan=false;
function ledak(x,y){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const w=['#ffd27a','#ee8c9e','#fbf5e9','#9fd8ff'][Math.random()*4|0];for(let i=0;i<50;i++){const a=Math.random()*7,v=Math.random()*4+1;titik.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v,h:70,w})}if(!jalan){jalan=true;cv.width=innerWidth;cv.height=innerHeight;gerak()}}
function gerak(){g.clearRect(0,0,cv.width,cv.height);titik=titik.filter(t=>t.h-->0);for(const t of titik){t.x+=t.u;t.y+=t.v;t.v+=.05;g.globalAlpha=t.h/70;g.fillStyle=t.w;g.fillRect(t.x,t.y,3,3)}if(titik.length)requestAnimationFrame(gerak);else jalan=false}
document.body.style.overflow='hidden';
$('#amplop').onclick=function(){this.onclick=null;this.classList.add('buka');setTimeout(()=>{for(let k=0;k<4;k++)setTimeout(()=>ledak(innerWidth*(.2+Math.random()*.6),innerHeight*(.15+Math.random()*.35)),k*220)},600);setTimeout(()=>{$('#awal').classList.add('hilang');document.body.style.overflow=''},1900)};
pasang();tampil(0);

/* Lagu: coba putar saat dibuka; kalau diblokir browser, putar di ketukan pertama. */
const lagu=$('#lagu');
const putar=()=>lagu.play().catch(()=>{});
putar();
document.addEventListener('click',putar,{once:true});
