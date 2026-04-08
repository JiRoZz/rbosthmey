 // SPA Navigation
    const sections = {
      home: document.getElementById('home'),
      services: document.getElementById('services'),
      portfolio: document.getElementById('portfolio'),
      about: document.getElementById('about'),
      contact: document.getElementById('contact')
    };
    function showSection(sectionId) {
      Object.keys(sections).forEach(id => sections[id].classList.remove('active'));
      sections[sectionId].classList.add('active');
      document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-nav') === sectionId) link.classList.add('nav-active');
        else link.classList.remove('nav-active');
      });
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) mobileMenu.classList.add('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-nav');
        if (target && sections[target]) showSection(target);
      });
    });
    showSection('home');

    // Dark Mode
    const darkToggle = document.getElementById('darkModeToggle');
    if (localStorage.getItem('darkMode') === 'enabled') {
      document.body.classList.add('dark-mode');
      darkToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
      const icon = darkToggle.querySelector('i');
      if (isDark) icon.classList.replace('fa-moon', 'fa-sun');
      else icon.classList.replace('fa-sun', 'fa-moon');
    });

    // Mobile menu
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      });
    }

    // ---------- TELEGRAM DEEP LINK (NO TOKEN) ----------
    // Set your Telegram username here (without @)
    const TELEGRAM_USERNAME = 'jiro_uvu_7';  // <-- CHANGE to your actual username
    
    const contactForm = document.getElementById('contactForm');
    const feedbackEl = document.getElementById('formFeedback');
    const errorEl = document.getElementById('formError');

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
          errorEl.textContent = '❌ Please fill in all required fields (*).';
          errorEl.classList.remove('hidden');
          feedbackEl.classList.add('hidden');
          setTimeout(() => errorEl.classList.add('hidden'), 3000);
          return;
        }
        if (!email.includes('@')) {
          errorEl.textContent = '❌ Please enter a valid email address.';
          errorEl.classList.remove('hidden');
          setTimeout(() => errorEl.classList.add('hidden'), 3000);
          return;
        }

        // Build the message text
        const text = `New inquiry from LOY-Media website:%0A%0A👤 Name: ${name}%0A📧 Email: ${email}%0A📞 Phone: ${phone || '—'}%0A💬 Message: ${message}`;
        // Create Telegram deep link (open chat with username, pre-filled text)
        const telegramUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;
        
        // Show feedback and open Telegram
        feedbackEl.innerHTML = '✅ Redirecting to Telegram... Please send the message.';
        feedbackEl.classList.remove('hidden');
        errorEl.classList.add('hidden');
        
        // Open Telegram (web or app) in a new tab
        window.open(telegramUrl, '_blank');
        
        // Optionally reset form after a short delay
        setTimeout(() => {
          contactForm.reset();
          feedbackEl.innerHTML = '📨 Thank you! Please complete the message in Telegram and send it to us.';
          setTimeout(() => feedbackEl.classList.add('hidden'), 5000);
        }, 1500);
      });
    }