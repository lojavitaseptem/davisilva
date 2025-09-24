// Custom cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

let posX = 0, posY = 0;
let mouseX = 0, mouseY = 0;

// Check if GSAP is loaded before using it
if (typeof TweenMax !== 'undefined') {
  TweenMax.to({}, 0.016, {
    repeat: -1,
    onRepeat: function() {
      posX += (mouseX - posX) / 9;
      posY += (mouseY - posY) / 9;

      TweenMax.set(follower, {
        css: {
          left: posX - 12,
          top: posY - 12
        }
      });

      TweenMax.set(cursor, {
        css: {
          left: mouseX,
          top: mouseY
        }
      });
    }
  });

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
} else {
  // Fallback if GSAP is not loaded
  document.addEventListener('mousemove', (e) => {
    if (cursor && follower) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      follower.style.left = (e.clientX - 12) + 'px';
      follower.style.top = (e.clientY - 12) + 'px';
    }
  });
}

// Cursor hover effects
document.querySelectorAll('a, button, .portfolio-item').forEach(link => {
  link.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    follower.classList.add('active');
  });

  link.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    follower.classList.remove('active');
  });
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    // Only apply smooth scrolling for same-page anchors
    if (this.getAttribute('href') === '#') return;
    
    e.preventDefault();
    
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  });
});

// Scroll reveal animations
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

// Typing effect for main title
const mainTitle = document.querySelector('.main-title');
if (mainTitle) {
  const text = mainTitle.textContent;
  mainTitle.textContent = '';

  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      mainTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }

  // Initialize typing effect when element is in view
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeWriter();
        titleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  titleObserver.observe(mainTitle);
}

// Portfolio item tilt effect
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const angleY = (x - centerX) / 25;
    const angleX = (centerY - y) / 25;
    
    item.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px)`;
  });
  
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// Form submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone') ? document.getElementById('phone').value : '';
    const projectType = document.getElementById('projectType').value;
    const description = document.getElementById('description').value;
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, phone, projectType, description });
    
    // Show success message
    alert('Obrigado pelo seu contato! Entrarei em contato em breve.');
    
    // Reset form
    contactForm.reset();
  });
}

// Parallax effect for background elements
document.addEventListener('mousemove', (e) => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const x = (window.innerWidth - e.pageX) / 50;
    const y = (window.innerHeight - e.pageY) / 50;
    
    hero.style.backgroundPosition = `${x}px ${y}px`;
  }
});

// Lead Magnet Popup
const leadMagnetPopup = document.getElementById('leadMagnetPopup');
const popupClose = document.getElementById('popupClose');
const leadForm = document.getElementById('leadForm');

// Show popup after 10 seconds or when user scrolls 50% of page
let popupShown = false;

function showPopup() {
  if (!popupShown && !localStorage.getItem('popupShown')) {
    leadMagnetPopup.classList.add('show');
    popupShown = true;
  }
}

// Show popup after 10 seconds
setTimeout(showPopup, 10000);

// Show popup when user scrolls 50% of page
window.addEventListener('scroll', () => {
  const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  if (scrollPercent > 50 && !popupShown) {
    showPopup();
  }
});

// Close popup
popupClose.addEventListener('click', () => {
  leadMagnetPopup.classList.remove('show');
  localStorage.setItem('popupShown', 'true');
});

// Close popup when clicking outside
leadMagnetPopup.addEventListener('click', (e) => {
  if (e.target === leadMagnetPopup) {
    leadMagnetPopup.classList.remove('show');
    localStorage.setItem('popupShown', 'true');
  }
});

// Handle lead form submission
leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = leadForm.querySelector('input[type="email"]').value;
  
  // In a real application, you would send this to your email service
  console.log('Lead captured:', email);
  
  // Show success message
  alert('Obrigado! O e-book será enviado para seu e-mail em breve.');
  
  // Close popup and mark as shown
  leadMagnetPopup.classList.remove('show');
  localStorage.setItem('popupShown', 'true');
  
  // Reset form
  leadForm.reset();
});

// WhatsApp button animation on scroll
const whatsappFloat = document.getElementById('whatsappFloat');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  
  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    // Scrolling down - hide WhatsApp button
    whatsappFloat.style.transform = 'translateY(100px)';
  } else {
    // Scrolling up - show WhatsApp button
    whatsappFloat.style.transform = 'translateY(0)';
  }
  
  lastScrollY = currentScrollY;
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenuToggle.contains(event.target) && !navMenu.contains(event.target)) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
  // Add reveal class to elements for animation
  document.querySelectorAll('.about, .portfolio, .contact, .portfolio-page, .contact-page, .social-proof, .services').forEach(section => {
    section.classList.add('reveal');
  });
  
  // Immediately activate all reveal elements to ensure visibility
  // This ensures content is visible even if IntersectionObserver fails
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(element => {
      element.classList.add('active');
    });
  }, 100);
});