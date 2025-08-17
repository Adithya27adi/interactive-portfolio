// Portfolio Data
const portfolioData = {
  name: "Adithya",
  title: "Full Stack Developer | Open Source Contributor | UI/UX Specialist",
  experience: "30+ years",
  about: "With 30+ years of experience in web development, I've honed my craft across a diverse range of technologies, including HTML, CSS, JavaScript, WordPress, Bootstrap, Tailwind CSS, React, Node.js, and much more. My expertise lies in crafting high-conversion websites that not only look good but also perform exceptionally. I specialize in building pixel-perfect UIs that captivate users and scalable backend systems that power robust applications. This portfolio is a testament to my dedication and skill, designed to reflect the quality and attention to detail worthy of a top-tier brand.",
  skills: [
    {"name": "HTML5", "icon": "fab fa-html5", "color": "text-orange-500", "percentage": 95},
    {"name": "CSS3", "icon": "fab fa-css3-alt", "color": "text-blue-500", "percentage": 90},
    {"name": "Bootstrap", "icon": "fab fa-bootstrap", "color": "text-purple-600", "percentage": 85},
    {"name": "JavaScript / ES6+", "icon": "fab fa-js-square", "color": "text-yellow-500", "percentage": 92},
    {"name": "Python", "icon": "fab fa-python", "color": "text-blue-500", "percentage": 88},
    {"name": "Django", "icon": "fas fa-code", "color": "text-green-600", "percentage": 85},
    {"name": "WordPress", "icon": "fab fa-wordpress", "color": "text-gray-400", "percentage": 90},
    {"name": "Databases (SQL/NoSQL)", "icon": "fas fa-database", "color": "text-purple-400", "percentage": 80},
    {"name": "Git / GitHub", "icon": "fab fa-git-alt", "color": "text-red-600", "percentage": 95},
    {"name": "Cloud (AWS/GCP)", "icon": "fab fa-aws", "color": "text-orange-400", "percentage": 78}
  ],
  projects: [
    {
      title: "Food Waste Analysis System",
      description: "A comprehensive data science project leveraging Python, SHAP (SHapley Additive exPlanations), and Streamlit to analyze food waste patterns and recommend effective redistribution strategies for surplus food. This project offers predictive insights and actionable steps to minimize waste.",
      technologies: ["Python", "SHAP", "Streamlit", "Data Science"],
      link: "https://github.com/yourusername/food-waste-analysis",
      image: "https://via.placeholder.com/400x250?text=Food+Waste+Analysis"
    },
    {
      title: "Bias Buster AI",
      description: "An innovative Machine Learning solution designed to identify and mitigate algorithmic biases within critical government welfare schemes. This project ensures fairness and equity in resource allocation, promoting just outcomes for all beneficiaries.",
      technologies: ["Machine Learning", "AI", "Python", "Ethics"],
      link: "https://github.com/yourusername/bias-buster-ai",
      image: "https://via.placeholder.com/400x250?text=Bias+Buster+AI"
    },
    {
      title: "Password Generator App",
      description: "A secure and intuitive password generator application built with HTML, CSS, and JavaScript. It allows users to create strong, customizable passwords with options for length, character types, and special symbols, enhancing online security.",
      technologies: ["HTML", "CSS", "JavaScript", "Security"],
      link: "http://127.0.0.1:5500/Passwordgenerator/Pass.html",
      image: "https://via.placeholder.com/400x250?text=Password+Generator"
    },
    {
      title: "Your Next Big Project Idea!",
      description: "This spot is reserved for our collaboration! Whether it's a dynamic web application, a robust backend system, or a captivating UI/UX design, let's build something extraordinary together.",
      technologies: ["Collaboration", "Innovation", "Custom Solutions"],
      link: "#contact",
      image: "https://via.placeholder.com/400x250?text=Let's+Collaborate"
    }
  ],
  contact: {
    email: "yourname@example.com",
    social: {
      linkedin: "https://linkedin.com/in/yourprofile",
      github: "https://github.com/yourusername",
      twitter: "https://twitter.com/yourtwitter"
    }
  }
};

// Utility Functions
const utils = {
  // Debounce function for performance
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for scroll events
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  },

  // Get random number between min and max
  random(min, max) {
    return Math.random() * (max - min) + min;
  },

  // Animate number counter
  animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(start + (end - start) * easeOutQuart);
      
      element.textContent = current + (end >= 100 ? '+' : '');
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }
};

// Particle Animation System
class ParticleSystem {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.animationId = null;
    this.init();
  }

  init() {
    this.createCanvas();
    this.createParticles();
    this.animate();
    this.bindEvents();
  }

  createCanvas() {
    const container = document.getElementById('particles');
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    container.appendChild(this.canvas);
    this.resize();
  }

  createParticles() {
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    this.particles = [];
    
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: utils.random(0, this.canvas.width),
        y: utils.random(0, this.canvas.height),
        vx: utils.random(-0.5, 0.5),
        vy: utils.random(-0.5, 0.5),
        size: utils.random(1, 3),
        opacity: utils.random(0.3, 0.8),
        color: this.getParticleColor()
      });
    }
  }

  getParticleColor() {
    const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
    return colors[Math.floor(utils.random(0, colors.length))];
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Bounce off edges
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      // Draw particle
      this.ctx.save();
      this.ctx.globalAlpha = particle.opacity;
      this.ctx.fillStyle = particle.color;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
      
      // Draw connections
      this.particles.slice(index + 1).forEach(otherParticle => {
        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          this.ctx.save();
          this.ctx.globalAlpha = (100 - distance) / 100 * 0.2;
          this.ctx.strokeStyle = particle.color;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(otherParticle.x, otherParticle.y);
          this.ctx.stroke();
          this.ctx.restore();
        }
      });
    });
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.createParticles();
  }

  bindEvents() {
    window.addEventListener('resize', utils.debounce(() => this.resize(), 250));
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

// Custom Cursor
class CustomCursor {
  constructor() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    this.cursor = document.querySelector('.cursor');
    this.cursorFollower = document.querySelector('.cursor-follower');
    if (!this.cursor || !this.cursorFollower) return;
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.cursor.style.left = e.clientX + 'px';
      this.cursor.style.top = e.clientY + 'px';
      
      setTimeout(() => {
        this.cursorFollower.style.left = e.clientX + 'px';
        this.cursorFollower.style.top = e.clientY + 'px';
      }, 100);
    });

    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill');
    hoverElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        this.cursor.style.transform = 'scale(1.5)';
        this.cursorFollower.style.transform = 'scale(1.5)';
      });
      
      element.addEventListener('mouseleave', () => {
        this.cursor.style.transform = 'scale(1)';
        this.cursorFollower.style.transform = 'scale(1)';
      });
    });
  }
}

// Typing Effect
class TypingEffect {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.init();
  }

  init() {
    this.type();
  }

  type() {
    const currentText = this.texts[this.textIndex];
    
    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let typeSpeed = this.isDeleting ? this.speed / 2 : this.speed;

    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      typeSpeed = 500; // Pause before next text
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// Intersection Observer for Animations
class AnimationObserver {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    this.animatedElements = new Set();
    this.init();
  }

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          
          // Mark as animated to prevent re-animation
          this.animatedElements.add(entry.target);
          
          // Trigger specific animations
          this.handleSpecificAnimations(entry.target);
        }
      });
    }, this.observerOptions);

    this.observeElements();
  }

  observeElements() {
    const elements = document.querySelectorAll('.section, .project-card, .skill, .contact__card, .hero');
    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      this.observer.observe(el);
    });
  }

  handleSpecificAnimations(element) {
    // Animate skill bars
    if (element.classList.contains('skill')) {
      const progressBar = element.querySelector('.skill__progress');
      const percentage = element.dataset.skill;
      if (progressBar && percentage) {
        setTimeout(() => {
          progressBar.style.width = percentage + '%';
        }, 200);
      }
    }

    // Animate counters in hero section
    if (element.classList.contains('hero')) {
      const counters = element.querySelectorAll('.stat__number');
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        setTimeout(() => {
          utils.animateCounter(counter, 0, target, 2000);
        }, 500);
      });
    }

    // Also check if this is the skills section
    if (element.id === 'skills') {
      const skillBars = element.querySelectorAll('.skill__progress');
      skillBars.forEach((bar, index) => {
        const skill = bar.closest('.skill');
        const percentage = skill.dataset.skill;
        setTimeout(() => {
          bar.style.width = percentage + '%';
        }, index * 100 + 300);
      });
    }
  }
}

// Navigation Controller
class Navigation {
  constructor() {
    this.nav = document.getElementById('navbar');
    this.navToggle = document.getElementById('nav-toggle');
    this.navMenu = document.getElementById('nav-menu');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.scrollProgress = document.getElementById('scroll-progress');
    this.init();
  }

  init() {
    this.bindEvents();
    this.updateActiveLink();
  }

  bindEvents() {
    // Mobile menu toggle
    if (this.navToggle) {
      this.navToggle.addEventListener('click', () => {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');
      });
    }

    // Close mobile menu on link click
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Close mobile menu
        this.navMenu.classList.remove('active');
        if (this.navToggle) this.navToggle.classList.remove('active');
        
        // Handle smooth scrolling
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Scroll events
    window.addEventListener('scroll', utils.throttle(() => {
      this.updateScrollProgress();
      this.updateActiveLink();
      this.updateNavBackground();
    }, 16));
  }

  updateScrollProgress() {
    if (this.scrollProgress) {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      this.scrollProgress.style.width = scrollPercent + '%';
    }
  }

  updateActiveLink() {
    const sections = document.querySelectorAll('.section, .hero');
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        this.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  updateNavBackground() {
    if (window.pageYOffset > 50) {
      this.nav.classList.add('scrolled');
    } else {
      this.nav.classList.remove('scrolled');
    }
  }
}

// Theme Controller
class ThemeController {
  constructor() {
    this.themeToggle = document.getElementById('theme-toggle');
    this.currentTheme = localStorage.getItem('theme') || 'dark';
    this.init();
  }

  init() {
    this.setTheme(this.currentTheme);
    this.bindEvents();
  }

  bindEvents() {
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(this.currentTheme);
    localStorage.setItem('theme', this.currentTheme);
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-color-scheme', theme);
    if (this.themeToggle) {
      const icon = this.themeToggle.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'fas fa-sun';
        } else {
          icon.className = 'fas fa-moon';
        }
      }
    }
  }
}

// Contact Form Controller
class ContactForm {
  constructor() {
    this.form = document.getElementById('contact-form');
    if (!this.form) return;
    
    this.submitBtn = this.form.querySelector('button[type="submit"]');
    this.btnText = this.submitBtn.querySelector('.btn-text');
    this.btnLoading = this.submitBtn.querySelector('.btn-loading');
    this.successMessage = document.getElementById('form-success');
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    // Real-time validation
    const inputs = this.form.querySelectorAll('.form-control');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      input.addEventListener('input', () => {
        this.clearError(input);
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name');
    const errorElement = document.getElementById(`${fieldName}-error`);
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
      case 'name':
        if (!value) {
          errorMessage = 'Name is required';
          isValid = false;
        } else if (value.length < 2) {
          errorMessage = 'Name must be at least 2 characters';
          isValid = false;
        }
        break;
      
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          errorMessage = 'Email is required';
          isValid = false;
        } else if (!emailRegex.test(value)) {
          errorMessage = 'Please enter a valid email';
          isValid = false;
        }
        break;
      
      case 'subject':
        if (!value) {
          errorMessage = 'Subject is required';
          isValid = false;
        }
        break;
      
      case 'message':
        if (!value) {
          errorMessage = 'Message is required';
          isValid = false;
        } else if (value.length < 10) {
          errorMessage = 'Message must be at least 10 characters';
          isValid = false;
        }
        break;
    }

    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.toggle('show', !isValid);
    }

    field.classList.toggle('error', !isValid);
    return isValid;
  }

  clearError(field) {
    const fieldName = field.getAttribute('name');
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    if (errorElement) {
      errorElement.classList.remove('show');
    }
    field.classList.remove('error');
  }

  async handleSubmit() {
    // Validate all fields
    const inputs = this.form.querySelectorAll('.form-control');
    let isFormValid = true;

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) return;

    // Show loading state
    this.setLoadingState(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      this.showSuccess();
      this.form.reset();
    } catch (error) {
      console.error('Form submission error:', error);
      // Handle error (in a real app, show error message)
    } finally {
      this.setLoadingState(false);
    }
  }

  setLoadingState(loading) {
    this.submitBtn.disabled = loading;
    if (this.btnText) this.btnText.classList.toggle('hidden', loading);
    if (this.btnLoading) this.btnLoading.classList.toggle('hidden', !loading);
  }

  showSuccess() {
    if (this.successMessage) {
      this.successMessage.classList.remove('hidden');
      setTimeout(() => {
        this.successMessage.classList.add('hidden');
      }, 5000);
    }
  }
}

// Project Modal Controller
class ProjectModal {
  constructor() {
    this.modal = document.getElementById('project-modal');
    this.modalBody = document.getElementById('modal-body');
    this.closeBtn = document.getElementById('modal-close');
    this.backdrop = this.modal ? this.modal.querySelector('.modal__backdrop') : null;
    
    if (!this.modal) return;
    this.init();
  }

  init() {
    this.bindEvents();
    this.setupProjectCards();
  }

  setupProjectCards() {
    // Wait for DOM to be ready, then set up project cards
    setTimeout(() => {
      const projectCards = document.querySelectorAll('.project-card');
      projectCards.forEach((card, index) => {
        // Add click handler to the whole card
        card.addEventListener('click', (e) => {
          // Don't open modal if clicking on external links
          if (e.target.closest('a[target="_blank"]')) return;
          
          e.preventDefault();
          this.openModal(index);
        });
        
        // Also set up individual preview buttons if they exist
        const previewBtn = card.querySelector('.project__preview');
        if (previewBtn) {
          previewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openModal(index);
          });
        }
      });
    }, 100);
  }

  bindEvents() {
    // Close modal events
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeModal());
    }
    
    if (this.backdrop) {
      this.backdrop.addEventListener('click', () => this.closeModal());
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('show')) {
        this.closeModal();
      }
    });
  }

  openModal(projectIndex) {
    const project = portfolioData.projects[projectIndex];
    if (!project) return;

    this.modalBody.innerHTML = `
      <h2 style="margin-bottom: 1rem; color: var(--color-text);">${project.title}</h2>
      <div style="height: 200px; background: var(--gradient-accent); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
        <i class="fas fa-image" style="font-size: 3rem; color: white; opacity: 0.5;"></i>
      </div>
      <p style="margin-bottom: 1.5rem; line-height: 1.6; color: var(--color-text-secondary);">${project.description}</p>
      <div style="margin-bottom: 1.5rem;">
        <h3 style="margin-bottom: 0.5rem; color: var(--color-text);">Technologies Used:</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${project.technologies.map(tech => `
            <span style="background: var(--color-primary); color: white; padding: 0.25rem 0.5rem; border-radius: 1rem; font-size: 0.875rem;">${tech}</span>
          `).join('')}
        </div>
      </div>
      ${project.link !== '#contact' ? `
        <a href="${project.link}" target="_blank" class="btn btn--primary" style="display: inline-flex; align-items: center; gap: 0.5rem;">
          <span>View Project</span>
          <i class="fas fa-external-link-alt"></i>
        </a>
      ` : `
        <button class="btn btn--primary" style="display: inline-flex; align-items: center; gap: 0.5rem;" onclick="document.getElementById('project-modal').classList.remove('show'); document.querySelector('#contact').scrollIntoView({behavior: 'smooth', block: 'start'});">
          <span>Get In Touch</span>
          <i class="fas fa-envelope"></i>
        </button>
      `}
    `;

    this.modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  }
}

// Floating Action Button
class FloatingActionButton {
  constructor() {
    this.fab = document.getElementById('fab');
    this.fabButton = document.getElementById('fab-button');
    if (!this.fab || !this.fabButton) return;
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    // Show/hide FAB based on scroll position
    window.addEventListener('scroll', utils.throttle(() => {
      if (window.pageYOffset > 300) {
        this.fab.classList.add('show');
      } else {
        this.fab.classList.remove('show');
      }
    }, 100));

    // Scroll to top on click
    this.fabButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Main Application Controller
class PortfolioApp {
  constructor() {
    this.components = {};
    this.init();
  }

  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
    } else {
      this.initializeComponents();
    }
  }

  initializeComponents() {
    try {
      // Initialize all components
      this.components.particleSystem = new ParticleSystem();
      this.components.customCursor = new CustomCursor();
      this.components.navigation = new Navigation();
      this.components.themeController = new ThemeController();
      this.components.animationObserver = new AnimationObserver();
      this.components.contactForm = new ContactForm();
      this.components.projectModal = new ProjectModal();
      this.components.fab = new FloatingActionButton();

      // Initialize typing effect
      const typingElement = document.getElementById('typing-text');
      if (typingElement) {
        new TypingEffect(typingElement, ['Adithya', 'Full Stack Developer', 'UI/UX Designer', 'Problem Solver']);
      }

      // Add smooth scroll behavior
      this.addSmoothScrolling();
      
      // Initialize performance optimizations
      this.optimizePerformance();

      console.log('Portfolio initialized successfully! 🚀');
    } catch (error) {
      console.error('Error initializing portfolio:', error);
    }
  }

  addSmoothScrolling() {
    // Smooth scroll for all internal links (including scroll indicator)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
          const offsetTop = target.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  optimizePerformance() {
    // Lazy load images when they exist
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }

    // Optimize animations for better performance
    if (window.DeviceMotionEvent) {
      window.addEventListener('devicemotion', utils.throttle(() => {
        document.body.classList.add('reduce-motion');
      }, 100));
    }
  }

  // Public method to destroy components (useful for cleanup)
  destroy() {
    Object.values(this.components).forEach(component => {
      if (component && typeof component.destroy === 'function') {
        component.destroy();
      }
    });
  }
}

// Initialize the application
const app = new PortfolioApp();

// Export for potential use in other scripts
window.PortfolioApp = app;