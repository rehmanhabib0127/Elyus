const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const toggle = document.getElementById('mobileToggle');
const panel = document.getElementById('mobilePanel');
if(toggle && panel){
  toggle.addEventListener('click', ()=> panel.classList.toggle('open'));
  panel.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> panel.classList.remove('open')));
}

const siteHeader = document.querySelector('header');
if(siteHeader){
  const setHeaderState = ()=>{
    if(window.scrollY > 40){ siteHeader.classList.add('scrolled'); }
    else{ siteHeader.classList.remove('scrolled'); }
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive:true });
}

// Initial opening curtain animation — only on first visit per session
const introEl = document.getElementById('elyfoIntro');
if(introEl){
  if(sessionStorage.getItem('elyusIntroSeen')){
    // Skip animation immediately for subsequent pages
    introEl.classList.add('hidden');
    // Also fast-forward hero enter animations (remove long delays)
    document.querySelectorAll('.enter').forEach(el => {
      el.style.animationDelay = '0s';
      el.style.animationDuration = '0.4s';
    });
  } else {
    // First visit: play animation, then mark as seen
    sessionStorage.setItem('elyusIntroSeen', '1');
    setTimeout(() => {
      introEl.classList.add('hidden');
    }, 1900);
  }
}

// Showreel video: autoplay when scrolled into view, pause when out of view
const showreelVideo = document.getElementById('showreelVideo');
const showreelMute = document.getElementById('showreelMute');
if(showreelVideo){
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reelObserver = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        if(!prefersReducedMotion){
          showreelVideo.play().catch(()=>{});
        }
      } else {
        showreelVideo.pause();
      }
    });
  }, { threshold: 0.35 });
  reelObserver.observe(showreelVideo);

  showreelVideo.addEventListener('click', ()=>{
    if(showreelVideo.paused){ showreelVideo.play().catch(()=>{}); }
    else{ showreelVideo.pause(); }
  });

  if(showreelMute){
    showreelMute.addEventListener('click', (e)=>{
      e.stopPropagation();
      showreelVideo.muted = !showreelVideo.muted;
      const unmuted = !showreelVideo.muted;
      showreelMute.classList.toggle('is-unmuted', unmuted);
      showreelMute.setAttribute('aria-pressed', String(unmuted));
      showreelMute.setAttribute('aria-label', unmuted ? 'Mute showreel' : 'Unmute showreel');
      if(unmuted && showreelVideo.paused){
        showreelVideo.play().catch(()=>{});
      }
    });
  }
}

