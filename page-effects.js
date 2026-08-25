document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav');
  const footer = document.querySelector('.contact-footer');
  const root = document.documentElement;

  const defaultTheme = {
    '--nav-link-bg': 'transparent',
    '--nav-hover-fill': '#F5A045',
    '--hamburger-hover-bg': '#F5A045',
  };

  const footerTheme = {
    '--nav-link-bg': '#F5A045',
    '--nav-hover-fill': '#fff',
    '--hamburger-hover-bg': '#fff',
  };

  const applyNavTheme = (theme) => {
    for (const [key, value] of Object.entries(theme)) {
      root.style.setProperty(key, value);
    }
  };

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -95% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        applyNavTheme(footerTheme);
      } else {
        applyNavTheme(defaultTheme);
      }
    });
  }, observerOptions);

  if (footer) {
    observer.observe(footer);
  } else {
    applyNavTheme(defaultTheme);
  }
});