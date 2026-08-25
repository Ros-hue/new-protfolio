const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('details').forEach((details, i) => {
    if (prefersReducedMotion) return;

    details.style.opacity = '0';
    details.style.transform = 'translateY(16px)';
    requestAnimationFrame(() => {
        const delayMs = 200 + i * 100; // stagger after page-header fades in
        details.style.transition =
            `opacity 0.45s ease-out ${delayMs}ms, transform 0.45s ease-out ${delayMs}ms`;
        details.style.opacity = '1';
        details.style.transform = 'translateY(0)';

        // Clean up inline styles once the entrance is done so they
        // don't interfere with anything else on the element.
        setTimeout(() => {
            details.style.transition = '';
            details.style.opacity = '';
            details.style.transform = '';
        }, delayMs + 450 + 50);
    });
});

function animateOpen(details) {
    const content = details.querySelector('.project-section-content');
    if (!content) return;

    details.setAttribute('open', '');

    triggerCardEntrances(details);

    if (prefersReducedMotion) return;

    content.style.overflow = 'hidden';
    content.style.height = '0px';


    requestAnimationFrame(() => {
        content.style.height = content.scrollHeight + 'px';
        content.addEventListener('transitionend', function handler(e) {
            if (e.propertyName !== 'height') return;
            content.style.height = '';
            content.style.overflow = '';
            content.removeEventListener('transitionend', handler);
        });
    });
}

function animateClose(details) {
    const content = details.querySelector('.project-section-content');
    if (!content) return;

    if (prefersReducedMotion) {
        details.removeAttribute('open');
        resetEntranceState(details);
        return;
    }

    content.style.overflow = 'hidden';
    content.style.height = content.scrollHeight + 'px';

    requestAnimationFrame(() => {
        content.style.height = '0px';
        content.addEventListener('transitionend', function handler(e) {
            if (e.propertyName !== 'height') return;
            details.removeAttribute('open');
            content.style.height = '';
            content.style.overflow = '';
            content.removeEventListener('transitionend', handler);

            resetEntranceState(details);
        });
    });
}

function resetEntranceState(details) {
    const elements = [
        ...details.querySelectorAll('.project-card.card-visible'),
        ...details.querySelectorAll('.gallery-item.item-visible'),
        ...details.querySelectorAll('.mini-card.card-visible'),
    ];

    elements.forEach(el => {
        el.getAnimations().forEach(anim => anim.cancel()); // Stop existing animations
        el.classList.remove('card-visible');
        el.classList.remove('item-visible');
        el.style.transitionDelay = '';
    });
}

document.querySelectorAll('details').forEach(details => {
    const summary = details.querySelector('summary');
    if (!summary) return;

    summary.addEventListener('click', e => {
        e.preventDefault();
        if (details.open) {
            details.classList.remove('is-open');
            animateClose(details);
        } else {
            details.classList.add('is-open');
            animateOpen(details);
        }
    });
});

function triggerCardEntrances(details) {
    const cards = [...details.querySelectorAll('.project-card')];
    const galleryItems = [...details.querySelectorAll('.gallery-item')];
    const miniCards = [...details.querySelectorAll('.mini-card')];

    const ENTRANCE_KEYFRAMES = [
        { opacity: 0, transform: 'translateY(28px)' },
        { opacity: 1, transform: 'translateY(0)' },
    ];

    cards.forEach((card, i) => {
        card.classList.add('card-visible');
        if (prefersReducedMotion) return;
        card.animate(ENTRANCE_KEYFRAMES, {
            duration: 400,
            delay: (i+1) * 120,
            easing: 'cubic-bezier(0, 0, 0.2, 1)', // ease-out
            fill: 'backwards', // hold 'from' state during delay
        });
    });

    galleryItems.forEach((item, i) => {
        item.classList.add('item-visible');
        if (prefersReducedMotion) return;
        item.animate(ENTRANCE_KEYFRAMES, {
            duration: 400,
            delay: (i+1) * 90,
            easing: 'cubic-bezier(0, 0, 0.2, 1)',
            fill: 'backwards',
        });
    });

    miniCards.forEach((card, i) => {
        card.classList.add('card-visible');
        if (prefersReducedMotion) return;
        card.animate(ENTRANCE_KEYFRAMES, {
            duration: 400,
            delay: (i+1) * 80,
            easing: 'cubic-bezier(0, 0, 0.2, 1)',
            fill: 'backwards',
        });
    });
}

// #region Drag and Drop Hash Navigation
addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash;
    if (hash) {
        const target = document.querySelector(hash);
        if (target && target.tagName === 'DETAILS') {
            target.setAttribute('open', '');
            target.classList.add('is-open'); // target for chevron css animation
            triggerCardEntrances(target);
            setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
        }
    }
});

