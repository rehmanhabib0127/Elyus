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

