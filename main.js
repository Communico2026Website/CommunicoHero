document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.getElementById('main-header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. FAQ Accordion functionality
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQ items first
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Toggle current FAQ item
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // 3. Scroll Reveal observer
  const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  // Observe alternating feature blocks
  const blocks = document.querySelectorAll('.feature-block');
  blocks.forEach(block => {
    // Set initial opacity and translate in css/js
    block.style.opacity = '0';
    block.style.transform = 'translateY(30px)';
    block.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    revealObserver.observe(block);
  });

  // Observe feature cards
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    revealObserver.observe(card);
  });

  // Add observer target classes on reveal
  revealObserver.observeElement = (el) => {
    // Custom helper if needed
  };

  // Override intersection entry to add reveal class
  const customRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, revealOptions);

  blocks.forEach(b => customRevealObserver.observe(b));
  cards.forEach(c => customRevealObserver.observe(c));

  // 4. Hero kinetic typing animation (sequence)
  const typedTextEl = document.getElementById('typed-text');
  const typingIcon = document.getElementById('typing-icon');
  const heroTitleEl = document.getElementById('hero-title');
  const heroActions = document.getElementById('kinetic-actions');

  const messages = [
    "Enterprise Agentic AI platform\u2028under your control",
    "AI Agents that\u2028Plan, Do, and Win"
  ];
  const typingSpeed = 80; // ms per character
  let currentMessage = 0;
  let charIndex = 0;

  function startTyping() {
    const msg = messages[currentMessage];
    if (charIndex < msg.length) {
      const ch = msg[charIndex];
      if (ch === '\u2028') {
        typedTextEl.innerHTML += '<br>';
      } else {
        typedTextEl.innerHTML += ch;
      }
      charIndex++;
      setTimeout(startTyping, typingSpeed);
    } else {
      // finished current message
      typingIcon.classList.remove('animating');
      heroTitleEl.classList.add('typing-done');

      if (currentMessage === 0 && heroActions) {
        heroActions.classList.add('visible'); // show buttons after first message
      }

      currentMessage++;
      if (currentMessage < messages.length) {
        // pause then start next message
        setTimeout(() => {
          typedTextEl.textContent = '';
          typedTextEl.innerHTML = '';
          charIndex = 0;
          typingIcon.classList.add('animating');
          startTyping();
        }, 500);
      } else {
        // all messages done – keep icon static and centered above final text
        typingIcon.classList.add('final');
        // optional: add any final styling class to wrapper if needed
      }
    }
  }

  if (typedTextEl) {
    typingIcon.classList.add('animating');
    startTyping();
  }


});
