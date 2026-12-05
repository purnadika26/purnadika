'use strict';
const c=window.PURNADIKA,$=s=>document.querySelector(s),el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
for(let i=0;i<85;i++){const s=el('i',undefined,'star');s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${i%7===0?3:1}px;height:${i%7===0?3:1}px;animation-delay:${Math.random()*5}s`;$('.stars').append(s)}
const opening=$('#opening');document.body.style.overflow='hidden';$('#enter').onclick=()=>{opening.classList.add('dismissed');opening.setAttribute('inert','');document.body.style.overflow='';$('#home').setAttribute('tabindex','-1');$('#home').focus({preventScroll:true})};
$('#menu').onclick=()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',open)};document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')});
$('#heroImg').src=c.fotoUtama;
c.profil.forEach(p=>{const d=el('article',undefined,'profile'),im=el('img');im.src=p.foto;im.alt=p.nama;im.loading='lazy';d.append(im,el('h3',p.nama),el('p',p.cerita));$('#profiles').append(d)});
const start=Date.parse(c.tanggalJadian);function tick(){if(!Number.isFinite(start)||start>Date.now()){$('#dateLabel').textContent='Tanggal awal hubungan belum ditentukan.';return}$('#dateLabel').textContent='Bersama sejak '+new Date(start).toLocaleDateString('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'});const t=Math.floor((Date.now()-start)/1000);[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].forEach((v,i)=>document.querySelectorAll('#counter strong')[i].textContent=String(v).padStart(2,'0'))}tick();if(Number.isFinite(start))setInterval(tick,1000);
c.perjalanan.forEach(m=>{const d=el('article',undefined,'moment');d.append(el('small',m.tanggal),el('h3',m.judul),el('p',m.cerita));$('#timeline').append(d)});
let shown=c.galeri,active=0;const dialog=$('#lightbox');function showPhoto(i){if(!shown.length)return;active=(i+shown.length)%shown.length;const p=shown[active];$('#largePhoto').src=p.foto;$('#largePhoto').alt=p.judul;if(!dialog.open)dialog.showModal()}
function render(){shown=c.galeri.filter(p=>p.kategori.toLowerCase()==='momen bersama');$('#gallery').replaceChildren();shown.forEach((p,i)=>{const b=el('button'),im=el('img');im.src=p.foto;im.alt=p.judul;im.loading='lazy';b.setAttribute('aria-label','Buka foto: '+p.judul);b.append(im);b.onclick=()=>showPhoto(i);$('#gallery').append(b)});$('#random').disabled=!shown.length}
render();$('#random').onclick=()=>showPhoto(Math.floor(Math.random()*shown.length));$('#closeLight').onclick=()=>dialog.close();$('#prev').onclick=()=>showPhoto(active-1);$('#next').onclick=()=>showPhoto(active+1);dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(active-1);if(e.key==='ArrowRight')showPhoto(active+1)});dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#letterText').textContent=c.surat;$('#openLetter').onclick=()=>{const open=$('#letterText').hidden;$('#letterText').hidden=!open;$('.letter').classList.toggle('open',open);$('#openLetter').textContent=open?'Tutup surat':'Buka surat cinta';$('#openLetter').setAttribute('aria-expanded',open)};
const audio=$('#audio');
$('#songTitle').textContent=c.lagu.judul;
audio.volume=0.45;
audio.onplay=()=>{$('#play').textContent='❚❚ Jeda musik';$('#record').classList.add('playing');$('#musicStatus').textContent='Musik sedang diputar.'};
audio.onpause=()=>{$('#play').textContent='▶ Putar musik';$('#record').classList.remove('playing');$('#musicStatus').textContent='Musik dijeda.'};
function startMusic(){if(!c.lagu.file||!audio.paused)return;audio.play().catch(()=>{$('#musicStatus').textContent='Tekan tombol masuk atau putar musik untuk memulai.'})}
if(c.lagu.file){audio.src=c.lagu.file;$('#play').disabled=false;$('#musicStatus').textContent='Menyiapkan musik...';$('#enter').addEventListener('click',startMusic,{once:true});startMusic()}
$('#play').onclick=()=>{if(audio.paused)startMusic();else audio.pause()};
audio.addEventListener('error',()=>{$('#musicStatus').textContent='File musik tidak dapat dimuat.'});
c.mimpi.forEach(m=>$('#dreams').append(el('div','✧ '+m)));
