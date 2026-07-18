document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('is-open');
      navLinks.classList.toggle('is-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('is-open');
        navLinks.classList.remove('is-open');
      });
    });
  }

  const heroVideo = document.querySelector('.hero-media');
  const heroPlay = document.querySelector('.hero-play');

  if (heroVideo && heroPlay) {
    heroPlay.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play();
        heroPlay.classList.add('is-playing');
      } else {
        heroVideo.pause();
        heroPlay.classList.remove('is-playing');
      }
    });

    heroVideo.addEventListener('play', () => heroPlay.classList.add('is-playing'));
    heroVideo.addEventListener('pause', () => heroPlay.classList.remove('is-playing'));
  }
});
