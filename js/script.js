document.addEventListener("DOMContentLoaded", () => {
  const scrollIcon = document.querySelector(".scroll-icon");
  scrollIcon.addEventListener("click", () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  });
});




const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });



    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
        } else {
        navbar.classList.remove('scrolled');
        }
    });





document.addEventListener("DOMContentLoaded", function() {
  const featureBoxes = document.querySelectorAll('.feature-box');
  const statBoxes = document.querySelectorAll('.stat-box-azul, .stat-box-naranja');
  const servicioBoxes = document.querySelectorAll('.servicio-box');

  const options = {
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, options);

  featureBoxes.forEach(box => {
    box.classList.add('fade-in-left');
    observer.observe(box);
  });

  statBoxes.forEach(box => {
    box.classList.add('fade-in-right');
    observer.observe(box);
  });

  servicioBoxes.forEach(box => {
    box.classList.add('fade-in-left');
    observer.observe(box);
  });
});