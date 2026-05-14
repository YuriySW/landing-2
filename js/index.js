// Mobile Navigation
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const hamburger = document.querySelector('.hamburger');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navList.classList.contains('active')) {
      navList.classList.remove('active');
      navToggle.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });
  // Header scroll effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    animateOnScroll();
  });
}

// Testimonial Slider
const testimonialSlider = document.querySelector('.testimonial-slider');
if (testimonialSlider) {
  const testimonials = document.querySelectorAll('.testimonial');
  const testimonialDots = document.querySelector('.testimonial-dots');
  const prevBtn = document.querySelector('.prev-testimonial');
  const nextBtn = document.querySelector('.next-testimonial');
  let currentTestimonial = 0;

  // Create dots
  testimonials.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      showTestimonial(index);
    });
    testimonialDots.appendChild(dot);
  });

  const dots = document.querySelectorAll('.testimonial-dot');

  function showTestimonial(index) {
    testimonials[currentTestimonial].classList.remove('active');
    dots[currentTestimonial].classList.remove('active');

    currentTestimonial = (index + testimonials.length) % testimonials.length;

    testimonials[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
  }

  prevBtn.addEventListener('click', () => {
    showTestimonial(currentTestimonial - 1);
  });

  nextBtn.addEventListener('click', () => {
    showTestimonial(currentTestimonial + 1);
  });

  // Auto-rotate testimonials
  let testimonialInterval = setInterval(() => {
    showTestimonial(currentTestimonial + 1);
  }, 5000);

  // Pause on hover

  testimonialSlider.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
  });

  testimonialSlider.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
      showTestimonial(currentTestimonial + 1);
    }, 5000);
  });
  if (testimonials.length > 0) testimonials[0].classList.add('active');
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Close all items
    faqItems.forEach((i) => {
      i.classList.remove('active');
    });

    // Open current if it was closed
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// Pricing Tabs
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const tabId = button.getAttribute('data-tab');

    // Remove active class from all buttons and contents
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    tabContents.forEach((content) => content.classList.remove('active'));

    // Add active class to clicked button and corresponding content
    button.classList.add('active');
    document.getElementById(tabId).classList.add('active');
  });
});

// Scroll animations
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.fade-in-up');

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementPosition < windowHeight - 100) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
};

// Initialize elements with fade-in-up class
document.querySelectorAll('section').forEach((section, index) => {
  if (index > 0) {
    // Skip first section
    section.classList.add('fade-in-up');
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Show first testimonial and tab content

  if (tabContents.length > 0) tabContents[0].classList.add('active');

  // Trigger scroll event to check initial position
  window.dispatchEvent(new Event('scroll'));

  // Service section navigation
  const serviceLinks = document.querySelectorAll('.service-link');
  const serviceSections = document.querySelectorAll('.service-section');

  if (serviceLinks.length > 0 && serviceSections.length > 0) {
    serviceLinks[0].classList.add('active');

    serviceLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        serviceLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');

        targetSection.scrollIntoView({behavior: 'smooth'});
      });
    });
  }
});
