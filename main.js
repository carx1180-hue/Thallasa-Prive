// ===== YEAR =====
    document.getElementById('year').textContent = new Date().getFullYear();

    // ===== HAMBURGER / DRAWER =====
    const drawer = document.getElementById('drawer');
    const burger = document.getElementById('hamburger');
    const closeBtn = document.getElementById('closeDrawer');
    function openDrawer(){drawer.classList.add('open'); burger.setAttribute('aria-expanded','true');}
    function closeDrawer(){drawer.classList.remove('open'); burger.setAttribute('aria-expanded','false');}
    burger.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e)=>{ if(e.target === drawer) closeDrawer(); });
    window.closeDrawer = closeDrawer; // for inline links

    // ===== SIMPLE CAROUSEL =====
    const track = document.getElementById('track');
    const slides = Array.from(track.children);
    let index = 0;
    function updateCarousel(){ track.style.transform = `translateX(-${index*100}%)`; }
    document.getElementById('prev').addEventListener('click',()=>{ index = (index-1+slides.length)%slides.length; updateCarousel(); });
    document.getElementById('next').addEventListener('click',()=>{ index = (index+1)%slides.length; updateCarousel(); });
    // Auto-advance (pause on hover)
    let timer = setInterval(()=>{ index=(index+1)%slides.length; updateCarousel(); }, 5000);
    track.parentElement.addEventListener('mouseenter',()=>clearInterval(timer));
    track.parentElement.addEventListener('mouseleave',()=>{ timer = setInterval(()=>{ index=(index+1)%slides.length; updateCarousel(); }, 5000); });

    // ===== ACCESSIBILITY ENHANCEMENTS =====
    // Keyboard support for carousel
    track.parentElement.addEventListener('keydown', (e)=>{
      if(e.key==='ArrowRight'){document.getElementById('next').click();}
      if(e.key==='ArrowLeft'){document.getElementById('prev').click();}
    });