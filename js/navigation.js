/**
 * Navigation and Global UI interactions
 */
import { Utils } from './utils.js';
import { Auth } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
  // Add page enter animation class
  document.body.classList.add('page-enter');

  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');

  if (mobileMenuBtn && mobileNavOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNavOverlay.classList.toggle('open');
      const icon = mobileNavOverlay.classList.contains('open') ? 'x' : 'menu';
      mobileMenuBtn.innerHTML = `<i data-lucide="${icon}"></i>`;
      lucide.createIcons();
    });
  }

  // Inject Auth UI
  const navActions = document.querySelectorAll('.nav-actions');
  const user = Auth.getCurrentUser();

  navActions.forEach(container => {
      if (user) {
          // Logged in UI
          const initials = user.name ? user.name.charAt(0).toUpperCase() : 'U';
          container.innerHTML = `
              <div style="display: flex; align-items: center; gap: 16px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                      <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--gold-primary); color: var(--bg-primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-family: var(--font-heading);">
                          ${initials}
                      </div>
                      <span class="text-primary" style="font-weight: 500; display: none;">${user.name}</span>
                  </div>
                  <button id="nav-logout-btn" class="btn btn-ghost" style="padding: 8px 16px;">Log Out</button>
              </div>
          `;
      } else {
          // Logged out UI
          container.innerHTML = `
              <a href="login.html" class="btn btn-ghost">Log In</a>
              <a href="signup.html" class="btn btn-gold">Sign Up</a>
          `;
      }
  });

  // Handle Logout clicks
  document.querySelectorAll('#nav-logout-btn').forEach(btn => {
      btn.addEventListener('click', () => {
          Auth.logout();
      });
  });

  // Active Link Highlighting
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') && currentPath.includes(link.getAttribute('href').replace('./', ''))) {
      link.classList.add('active');
    }
  });

  // Scroll Reveal Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  // Floating AI Button Toggle
  const aiBtn = document.getElementById('floating-ai-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => {
      window.location.href = 'ai-guide.html';
    });
  }

  // Country Selector Logic
  const countrySelector = document.getElementById('country-selector');
  if (countrySelector) {
    const savedCountry = Utils.getLocalData('voteflow_country', 'India');
    countrySelector.value = savedCountry;
    
    countrySelector.addEventListener('change', (e) => {
      Utils.saveLocalData('voteflow_country', e.target.value);
      Utils.showToast(`Country updated to ${e.target.value}`);
      // Dispatch custom event for pages that need to re-render
      window.dispatchEvent(new CustomEvent('countryChanged', { detail: e.target.value }));
    });
  }
});
