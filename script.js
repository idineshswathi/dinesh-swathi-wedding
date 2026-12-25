const soundBtn=document.getElementById('soundBtn');
soundBtn.addEventListener('click',()=>{const on=soundBtn.dataset.on!=='true';soundBtn.dataset.on=String(on);soundBtn.innerHTML=on?'♪ <span>Sound on</span>':'♪ <span>Sound off</span>';});
// Gentle reveal for sections as they enter the viewport.
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.section').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(18px)';el.style.transition='opacity .9s ease, transform .9s ease';observer.observe(el)});
const style=document.createElement('style');style.textContent='.section.visible{opacity:1!important;transform:translateY(0)!important}';document.head.append(style);
