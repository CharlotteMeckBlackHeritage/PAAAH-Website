const header = document.querySelector('[data-header]');
    const nav = document.querySelector('[data-nav]');
    const toggle = document.querySelector('[data-nav-toggle]');
    const year = document.querySelector('[data-year]');

    year.textContent = new Date().getFullYear();

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open');
    });

    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    });

    // Preview cleanup: remove the temporary email-provider setup note under the signup form.
    document.querySelectorAll('.signup small').forEach((note) => note.remove());


// Preview: show archive photos on the reverse of the feature cards, not the title side.
(() => {
  const images = ['DSC_0072.JPG', 'Celebrating 50 Years of Civil Rights Advocacy-4495.jpg', 'Allegra Westbrooks2.jpg'];
  document.querySelectorAll('.feature-grid article.flip-card').forEach((card, index) => {
    if (index >= images.length) return;
    const front = card.querySelector('.flip-card-front');
    const back = card.querySelector('.flip-card-back');
    const url = 'https://raw.githubusercontent.com/CharlotteMeckBlackHeritage/PAAAH-Website/main/' + encodeURIComponent(images[index]);
    if (front) {
      front.style.backgroundImage = 'none';
      front.querySelectorAll('span, p').forEach((element) => {
        if (/placeholder image/i.test(element.textContent || '')) element.remove();
      });
    }
    if (back) {
      back.style.backgroundImage = 'url("' + url + '")';
      back.style.backgroundSize = 'cover';
      back.style.backgroundPosition = 'center';
      const existingImage = back.querySelector('img');
      if (existingImage) {
        existingImage.src = url;
        existingImage.alt = card.querySelector('h3')?.textContent?.trim() || 'Archival photograph';
      }
    }
  });
})();
