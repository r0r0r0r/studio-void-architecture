document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('sliderContainer');
  const sliderAfter = document.getElementById('sliderAfter');
  const afterImg = document.getElementById('afterImg');
  const handle = document.getElementById('sliderHandle');
  let isDragging = false;

  // Align full-size image inside the clipped container to match the parent scale
  function resizeSlider() {
    if (container && afterImg) {
      const width = container.clientWidth;
      afterImg.style.width = width + 'px';
    }
  }

  // Handle positioning of slider
  function setSliderPosition(x) {
    if (!container) return;
    const rect = container.getBoundingClientRect();
    let position = ((x - rect.left) / rect.width) * 100;

    // Constrain position between 0% and 100%
    if (position < 0) position = 0;
    if (position > 100) position = 100;

    sliderAfter.style.width = position + '%';
    handle.style.left = position + '%';
  }

  // Mouse events
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    setSliderPosition(e.clientX);
    e.preventDefault(); // Prevents image drag ghosting
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch events for mobile responsiveness
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches.length > 0) {
      setSliderPosition(e.touches[0].clientX);
    }
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      setSliderPosition(e.touches[0].clientX);
    }
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Keep image aligned on window resize
  window.addEventListener('resize', resizeSlider);
  
  // Run once to initialize
  resizeSlider();
  
  // Make switchTransformation function globally accessible
  window.switchTransformation = function(id) {
    const beforeImg = document.getElementById('beforeImg');
    const btn1 = document.getElementById('btnTrans1');
    const btn2 = document.getElementById('btnTrans2');

    if (id === 1) {
      beforeImg.src = 'images/Whisk_1c75800cfcad5f7be1243a78c0cc0174dr.jpeg';
      afterImg.src = 'images/after.jpeg';
      btn1.classList.add('active');
      btn2.classList.remove('active');
    } else {
      beforeImg.src = 'images/Whisk_f59673dd2550226a93346a6df9d8178adr.jpeg';
      afterImg.src = 'images/after2.jpeg';
      btn1.classList.remove('active');
      btn2.classList.add('active');
    }
    
    // Allow small timeout for image src swap before recalculating dimensions
    setTimeout(resizeSlider, 50);
  };

  // Scroll Animations using Intersection Observer
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    threshold: 0.05,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    // Avoid hero section animating out on load, let it show immediately
    if (!section.classList.contains('hero')) {
      section.classList.add('reveal-on-scroll');
      observer.observe(section);
    } else {
      section.classList.add('revealed');
    }
  });
});
