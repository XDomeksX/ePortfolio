// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.mobile-menu-close');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    // Playable video thumbnails — click swaps thumbnail with embedded YouTube iframe
    document.querySelectorAll('[data-video]').forEach(thumb => {
        thumb.addEventListener('click', () => {
            const videoId = thumb.getAttribute('data-video');
            if (!videoId) return;
            const iframe = document.createElement('iframe');
            iframe.className = 'video-frame';
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            thumb.replaceWith(iframe);
        });
    });
});
