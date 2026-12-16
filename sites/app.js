const imageModal=document.querySelector('#image-modal');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#full-image').src=`assets/${button.dataset.image}.webp`;document.querySelector('#full-image').alt=button.querySelector('img').alt;document.querySelector('#image-title').textContent=button.dataset.title;imageModal.showModal()}));
document.querySelectorAll('dialog .close').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.project').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.type!==button.dataset.filter)}));

const motion = document.querySelector('.motion');
motion.hidden = false;
motion.addEventListener('click', () => {
  const paused = motion.parentElement.classList.toggle('paused');
  motion.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label', (paused ? 'Retomar' : 'Pausar') + ' animação dos sites');
});
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('entered');
      reveal.unobserve(entry.target);
    });
  }, {rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.manifest p,.section-head,.project,.value h2,.value-list>div,.price-card,.steps article,.faq h2,.questions details,.closing h2').forEach(el => {
    const siblings = [...el.parentElement.children];
    el.style.setProperty('--delay', (siblings.indexOf(el)%4)*75+'ms');
    reveal.observe(el);
  });
  document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.project').forEach(card=>{
      card.classList.remove('entered');
      reveal.observe(card);
    });
  }));
}

const originalTitle = document.title;
document.addEventListener('visibilitychange', () => {
  document.title = document.hidden ? 'OFERTA LIMITADA' : originalTitle;
});

const offerToggle = document.querySelector('.offer-toggle');
offerToggle.addEventListener('click', () => {
  const paused = offerToggle.parentElement.classList.toggle('is-paused');
  offerToggle.textContent = paused ? '▶' : 'Ⅱ';
  offerToggle.setAttribute('aria-label', paused ? 'Retomar faixa de oferta' : 'Pausar faixa de oferta');
});
