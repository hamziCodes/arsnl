const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('menu').onclick=()=>document.querySelector('nav').classList.toggle('open');
addEventListener('scroll',()=>{const h=document.querySelector('.hero>img');if(h&&scrollY<innerHeight)h.style.transform=`translateY(${scrollY*.18}px) scale(1.04)`},{passive:true});
