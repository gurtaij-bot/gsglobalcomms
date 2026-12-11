/* GS Global shared interactions */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile menu */
const bg=$('.burger'),menu=$('.menu');
if(bg)bg.addEventListener('click',()=>{const o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');bg&&bg.setAttribute('aria-expanded',false)}));

/* scroll progress, solid nav, back to top */
const bar=$('.bar'),nav=$('.nav'),tt=$('.totop');
const onS=()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);if(bar)bar.style.width=(p*100)+'%';nav&&nav.classList.toggle('solid',h.scrollTop>40);tt&&tt.classList.toggle('show',h.scrollTop>700)};
addEventListener('scroll',onS,{passive:true});onS();
tt&&tt.addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));

/* reveal on scroll + counters */
const count=el=>{const end=+el.dataset.count,suf=el.dataset.suffix||'',pre=el.dataset.prefix||'';if(RM){el.textContent=pre+end.toLocaleString('en-IN')+suf;return}
 const t0=performance.now(),dur=1500;const f=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=pre+Math.round(end*e).toLocaleString('en-IN')+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');$$('[data-count]',e.target).forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
$$('.rv,[data-count]').forEach(el=>io.observe(el));

/* rotating word in hero */
$$('[data-words]').forEach(el=>{const w=el.dataset.words.split('|');let i=0;if(RM)return;setInterval(()=>{i=(i+1)%w.length;el.classList.remove('swap');void el.offsetWidth;el.textContent=w[i];el.classList.add('swap')},2200)});

/* background video: pause for reduced motion, and when off screen */
$$('video.bgv').forEach(v=>{if(RM){v.removeAttribute('autoplay');v.pause();return}
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)});

/* reels: play when visible, tap for sound */
$$('.reel video').forEach(v=>{new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!RM)v.play().catch(()=>{});else v.pause()}),{threshold:.5}).observe(v)});
$$('.reel').forEach(r=>r.addEventListener('click',()=>openVid(r.dataset.full||r.querySelector('video').currentSrc)));

/* video modal */
let modal=$('.modal');
function openVid(src){if(!modal){modal=document.createElement('div');modal.className='modal';modal.innerHTML='<button class="x" aria-label="Close video"><svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><video controls playsinline></video>';document.body.append(modal);
 const close=()=>{modal.classList.remove('open');$('video',modal).pause()};$('.x',modal).onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
 const v=$('video',modal);v.src=src;modal.classList.add('open');v.play().catch(()=>{});$('.x',modal).focus()}
$$('[data-video]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openVid(b.dataset.video)}));
window.gsOpenVideo=openVid;

/* forms: build a mailto with the filled fields */
$$('form[data-mail]').forEach(f=>{const ok=$('.ok',f);
 f.addEventListener('submit',e=>{e.preventDefault();const need=$$('[required]',f).filter(x=>!x.value.trim());ok.style.display='block';
  if(need.length){ok.textContent='Please fill in: '+need.map(x=>x.dataset.n||x.name).join(', ')+'.';need[0].focus();return}
  const fd=new FormData(f),lines=[];for(const [k,v] of fd)if(String(v).trim())lines.push(k+': '+v);
  const subj=(f.dataset.mail||'Website enquiry')+' - '+(fd.get('Company')||fd.get('Name')||'');
  ok.textContent='Your email app should open with your message filled in. Press Send there. If nothing opens, email info@gsglobalcomms.com or use WhatsApp.';
  location.href='mailto:info@gsglobalcomms.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'))});
 const wb=$('[data-wa]',f);wb&&wb.addEventListener('click',()=>{const fd=new FormData(f),lines=[];for(const [k,v] of fd)if(String(v).trim())lines.push(k+': '+v);
  window.open('https://wa.me/919988205051?text='+encodeURIComponent('Hello GS Global\n\n'+lines.join('\n')),'_blank','noopener')})});

/* prefill from ?topic= / ?div= */
const qp=new URLSearchParams(location.search);
if(qp.get('div')){const r=$(`input[name="Division"][value="${qp.get('div')}"]`);r&&(r.checked=true)}
if(qp.get('topic')){const t=$('#c-topic');t&&(t.value=qp.get('topic'))}

/* year */
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
})();
