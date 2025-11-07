// ============================================
// Main JavaScript
// AI Training & Consultancy Website
// ============================================

(function() {
  'use strict';

  // ============================================
  // Navbar Scroll Effect
  // ============================================

  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  function handleNavbarScroll() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ============================================
  // Mobile Menu Toggle
  // ============================================

  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navbarMenu = document.getElementById('navbarMenu');

  if (mobileMenuToggle && navbarMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navbarMenu.classList.toggle('active');
      const isActive = navbarMenu.classList.contains('active');
      mobileMenuToggle.textContent = isActive ? '✕' : '☰';
      mobileMenuToggle.setAttribute('aria-expanded', isActive);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navbarMenu.classList.contains('active')) {
        navbarMenu.classList.remove('active');
        mobileMenuToggle.textContent = '☰';
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu when clicking on a link
    navbarMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navbarMenu.classList.contains('active')) {
          navbarMenu.classList.remove('active');
          mobileMenuToggle.textContent = '☰';
          mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // ============================================
  // Smooth Scroll
  // ============================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // Form Handling
  // ============================================

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactFormSubmit);
  }

  // Appointment Form
  const appointmentForm = document.getElementById('appointmentForm');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', handleAppointmentFormSubmit);
  }

  // Contact Form Submit Handler
  function handleContactFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Gönderiliyor...';
    submitBtn.disabled = true;

    // Simulate API call (replace with actual API endpoint)
    setTimeout(() => {
      console.log('Contact Form Data:', data);

      // Show success message
      showFormMessage('formMessage', 'success', 'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');

      // Reset form
      e.target.reset();

      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // TODO: Replace with actual API call
      // fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data)
      // })
      // .then(response => response.json())
      // .then(result => {
      //   showFormMessage('formMessage', 'success', 'Mesajınız başarıyla gönderildi!');
      //   e.target.reset();
      // })
      // .catch(error => {
      //   showFormMessage('formMessage', 'error', 'Bir hata oluştu. Lütfen tekrar deneyin.');
      // })
      // .finally(() => {
      //   submitBtn.textContent = originalText;
      //   submitBtn.disabled = false;
      // });
    }, 1500);
  }

  // Appointment Form Submit Handler
  function handleAppointmentFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Gönderiliyor...';
    submitBtn.disabled = true;

    // Simulate API call (replace with actual API endpoint)
    setTimeout(() => {
      console.log('Appointment Form Data:', data);

      // Show success message
      showFormMessage('formMessage', 'success', 'Randevunuz başarıyla oluşturuldu! Size e-posta ve SMS ile bilgilendirme göndereceğiz.');

      // Reset form and go back to step 1
      setTimeout(() => {
        window.location.reload();
      }, 3000);

      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // TODO: Replace with actual API call
      // fetch('/api/appointments', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data)
      // })
      // .then(response => response.json())
      // .then(result => {
      //   showFormMessage('formMessage', 'success', 'Randevunuz başarıyla oluşturuldu!');
      //   setTimeout(() => window.location.reload(), 3000);
      // })
      // .catch(error => {
      //   showFormMessage('formMessage', 'error', 'Bir hata oluştu. Lütfen tekrar deneyin.');
      // })
      // .finally(() => {
      //   submitBtn.textContent = originalText;
      //   submitBtn.disabled = false;
      // });
    }, 1500);
  }

  // Show form message
  function showFormMessage(elementId, type, message) {
    const messageElement = document.getElementById(elementId);
    if (!messageElement) return;

    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.style.display = 'block';

    // Scroll to message
    messageElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Auto hide after 10 seconds
    setTimeout(() => {
      messageElement.style.display = 'none';
    }, 10000);
  }

  // ============================================
  // Form Validation
  // ============================================

  // Add real-time validation to email inputs
  document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function() {
      validateEmail(this);
    });
  });

  // Add real-time validation to phone inputs
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('blur', function() {
      validatePhone(this);
    });
  });

  function validateEmail(input) {
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email)) {
      input.setCustomValidity('Geçerli bir e-posta adresi girin');
      input.style.borderColor = '#ef4444';
    } else {
      input.setCustomValidity('');
      input.style.borderColor = '';
    }
  }

  function validatePhone(input) {
    const phone = input.value.trim();
    const phoneRegex = /^[\d\s\(\)\+\-]+$/;

    if (phone && (!phoneRegex.test(phone) || phone.length < 10)) {
      input.setCustomValidity('Geçerli bir telefon numarası girin');
      input.style.borderColor = '#ef4444';
    } else {
      input.setCustomValidity('');
      input.style.borderColor = '';
    }
  }

  // ============================================
  // Animations on Scroll
  // ============================================

  function handleScrollAnimations() {
    const elements = document.querySelectorAll('.card, .service-detail, .timeline-item');

    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  }

  // Initialize animations
  document.querySelectorAll('.card, .service-detail, .timeline-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  window.addEventListener('scroll', handleScrollAnimations, { passive: true });
  handleScrollAnimations(); // Initial check

  // ============================================
  // Print Debug Info in Development
  // ============================================

  console.log('🤖 AI Eğitim & Danışmanlık Web Sitesi');
  console.log('📋 Formlar veritabanı entegrasyonuna hazır');
  console.log('🎨 Dark/Light mode aktif');
  console.log('📱 Responsive tasarım aktif');

  // ============================================
  // Database Integration Ready
  // ============================================

  /*
    VERİTABANI ENTEGRASYON REHBERİ

    Bu web sitesi backend entegrasyonuna hazırdır. Formlar için örnek API endpoint'leri:

    1. İletişim Formu:
       POST /api/contact
       Body: { name, email, phone, subject, message }

    2. Randevu Formu:
       POST /api/appointments
       Body: { fullName, company, email, phone, service, date, time, notes }

    Örnek Backend Stack:
    - Node.js + Express + MongoDB
    - Python + Flask/Django + PostgreSQL
    - PHP + Laravel + MySQL

    Form validation kurallari:
    - Email: RFC 5322 standardı
    - Telefon: En az 10 karakter
    - Tüm * işaretli alanlar zorunlu

    Güvenlik Önerileri:
    - CSRF token kullanımı
    - Rate limiting (spam koruması)
    - Input sanitization
    - SQL injection koruması
    - XSS koruması
  */

})();
