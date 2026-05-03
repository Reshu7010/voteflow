/**
 * Utility functions for VoteFlow
 */

export const Utils = {
  // Toast notification system
  showToast(message, duration = 3000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, duration + 300); // Wait for fadeOut animation
  },

  // Sanitize user input to prevent XSS
  sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    return input.replace(/<[^>]*>/g, '').trim();
  },

  // State Management Helpers
  saveSessionData(key, data) {
    sessionStorage.setItem(key, JSON.stringify(data));
  },

  getSessionData(key, defaultValue = null) {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },

  saveLocalData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  getLocalData(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },

  // Parse Markdown to simple HTML
  parseMarkdown(text) {
    let html = text
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Bullet points
      .replace(/^- (.*)$/gm, '<li>$1</li>')
      // Numbered lists
      .replace(/^\d+\. (.*)$/gm, '<li>$1</li>')
      // Headers
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      // Newlines to <br>
      .replace(/\n\n/g, '<br><br>');

    // Wrap lists (simple heuristic)
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    return html;
  }
};
