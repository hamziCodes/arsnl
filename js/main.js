const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('menu').onclick=()=>document.querySelector('nav').classList.toggle('open');
addEventListener('scroll',()=>{const h=document.querySelector('.hero>img');if(h&&scrollY<innerHeight)h.style.transform=`translateY(${scrollY*.18}px) scale(1.04)`},{passive:true});

document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))});
