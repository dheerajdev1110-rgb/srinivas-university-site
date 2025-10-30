// main.js

// Loader hide
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if(loader){
    setTimeout(()=> {
      loader.style.opacity = '0';
      loader.setAttribute('aria-hidden','true');
      setTimeout(()=> loader.remove(), 500);
    }, 600);
  }
  revealAll();
});

// Reveal on scroll
function revealAll(){
  document.querySelectorAll('.reveal').forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.top < window.innerHeight - 80) el.classList.add('visible');
  });
}
window.addEventListener('scroll', revealAll);

// Simple auto-slider for gallery
(function(){
  const slides = document.querySelector('.slides');
  if(!slides) return;
  let idx = 0;
  const total = slides.children.length;
  let timer = setInterval(()=> {
    idx = (idx + 1) % total;
    const child = slides.children[idx];
    slides.scrollTo({left: child.offsetLeft - slides.offsetLeft, behavior:'smooth'});
  }, 3500);
  slides.addEventListener('mouseenter', ()=> clearInterval(timer));
  slides.addEventListener('mouseleave', ()=> timer = setInterval(()=> {
    idx = (idx + 1) % total;
    const child = slides.children[idx];
    slides.scrollTo({left: child.offsetLeft - slides.offsetLeft, behavior:'smooth'});
  }, 3500));
})();

// Theme toggle (persist in localStorage)
(function(){
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  // read saved
  try {
    const saved = localStorage.getItem('theme');
    if(saved === 'dark') root.setAttribute('data-theme','dark');
  } catch(e){}
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const cur = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if(cur === 'dark') root.setAttribute('data-theme','dark');
      else root.removeAttribute('data-theme');
      try{ localStorage.setItem('theme', cur); }catch(e){}
    });
  }
})();