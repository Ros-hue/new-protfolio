/* Spider-Man custom cursor (images from curser/ by Sweezy Cursors — https://sweezy-cursors.com/)
   JS-driven so it works in every desktop browser, including Safari (.cur files don't).
   Touch devices are skipped entirely. */
(() => {
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouchDevice) return;

  const INTERACTIVE_SELECTOR =
    'a, button, select, label, summary, [role="button"], [role="link"], ' +
    '.draggable-item, .project-section, .categorySelect, .submit-button, ' +
    'input[type="submit"], input[type="button"], input[type="reset"], ' +
    'input[type="checkbox"], input[type="radio"]';

  const TEXT_FIELD_SELECTOR =
    'textarea, input[type="text"], input[type="email"], input[type="password"], ' +
    'input[type="search"], input[type="tel"], input[type="url"], input[type="number"]';

  const cursor = document.createElement('div');
  cursor.className = 'spidey-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.documentElement.appendChild(cursor);

  // Activates the CSS that hides the native cursor
  document.documentElement.classList.add('spidey-on');

  let firstMoveSeen = false;

  addEventListener('mousemove', (e) => {
    if (!firstMoveSeen) {
      firstMoveSeen = true;
      cursor.classList.add('is-active');
      // Jump to the pointer so it doesn't glide from the corner
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }, { passive: true });

  document.addEventListener('mouseover', (e) => {
    const hit = e.target instanceof Element ? e.target.closest(`${INTERACTIVE_SELECTOR}, ${TEXT_FIELD_SELECTOR}`) : null;

    if (!hit) {
      cursor.classList.remove('is-pointer', 'is-over-text');
      return;
    }
    if (hit.matches(TEXT_FIELD_SELECTOR)) {
      // Native text beam takes over
      cursor.classList.add('is-over-text');
      cursor.classList.remove('is-pointer');
    } else {
      cursor.classList.add('is-pointer');
      cursor.classList.remove('is-over-text');
    }
  });

  addEventListener('mousedown', () => cursor.classList.add('is-pressed'));
  addEventListener('mouseup', () => cursor.classList.remove('is-pressed'));

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
  document.addEventListener('mouseenter', () => {
    if (firstMoveSeen) cursor.classList.add('is-active');
  });
})();
