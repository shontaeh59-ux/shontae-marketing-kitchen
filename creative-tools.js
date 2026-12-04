const galleries = {
  excel: {
    kicker: 'Microsoft Excel · Academic project',
    title: 'Excel Superhero',
    items: [
      { src: '../assets/case-studies/creative-tools/excel-data.png', alt: 'Excel workbook with the Superheroes Data worksheet open', caption: '01 — Project overview', description: 'A structured superhero dataset organized across 26 columns for analysis.' },
      { src: '../assets/case-studies/creative-tools/excel-powers.png', alt: 'Excel Powers worksheet with superhero names and Boolean power fields', caption: '02 — Behind the logic', description: 'A wide Boolean matrix organizes 167 power attributes across 667 superhero records.' },
      { src: '../assets/case-studies/creative-tools/excel-insight.png', alt: 'Excel worksheet comparing average superhero height by publisher', caption: '03 — Final output', description: 'A publisher comparison identifies Image Comics as the highest average height in this dataset.' }
    ]
  },
  landbot: {
    kicker: 'Landbot · Academic / learning project',
    title: 'Interactive Chatbot',
    items: [
      { src: '../assets/case-studies/creative-tools/landbot-products.png', alt: 'User-facing LEGO discovery chatbot showing four product recommendations', caption: '01 — Chatbot experience', description: 'The user selects a budget and receives visual product options inside the conversation.' },
      { src: '../assets/case-studies/creative-tools/landbot-flow.png', alt: 'Landbot builder showing the complete connected conversation flow', caption: '02 — Conversation flow', description: 'The builder view reveals the connected messages, choices, branches, and responses behind the experience.' },
      { src: '../assets/case-studies/creative-tools/landbot-careers.png', alt: 'LEGO discovery chatbot jobs and careers path with yes and no choices', caption: '03 — Choice path', description: 'A separate branch guides users through careers information with a simple decision point.' }
    ]
  }
};

const dialog = document.querySelector('#project-lightbox');
const image = document.querySelector('#lightbox-image');
const caption = document.querySelector('#lightbox-caption');
const description = document.querySelector('#lightbox-description');
const count = document.querySelector('#lightbox-count');
const dots = document.querySelector('#gallery-dots');
const previous = document.querySelector('.gallery-prev');
const next = document.querySelector('.gallery-next');
const closeButton = document.querySelector('.lightbox-close');
let activeGallery = null;
let activeIndex = 0;
let opener = null;

function renderGallery() {
  const item = activeGallery.items[activeIndex];
  image.src = item.src;
  image.alt = item.alt;
  caption.textContent = item.caption;
  description.textContent = item.description;
  count.textContent = String(activeIndex + 1).padStart(2, '0');
  previous.disabled = activeIndex === 0;
  next.disabled = activeIndex === activeGallery.items.length - 1;
  dots.innerHTML = activeGallery.items.map((_, index) => `<button type="button" class="${index === activeIndex ? 'active' : ''}" aria-label="Show image ${index + 1}" aria-current="${index === activeIndex ? 'true' : 'false'}" data-index="${index}"></button>`).join('');
  dots.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
    activeIndex = Number(button.dataset.index);
    renderGallery();
  }));
}

document.querySelectorAll('[data-gallery]').forEach((button) => button.addEventListener('click', () => {
  opener = button;
  activeGallery = galleries[button.dataset.gallery];
  activeIndex = button.classList.contains('flow-card') ? 1 : 0;
  document.querySelector('#lightbox-kicker').textContent = activeGallery.kicker;
  document.querySelector('#lightbox-title').textContent = activeGallery.title;
  renderGallery();
  dialog.showModal();
  closeButton.focus();
}));

previous.addEventListener('click', () => { if (activeIndex > 0) { activeIndex -= 1; renderGallery(); } });
next.addEventListener('click', () => { if (activeIndex < activeGallery.items.length - 1) { activeIndex += 1; renderGallery(); } });
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { image.src = ''; opener?.focus(); });
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' && activeIndex > 0) { activeIndex -= 1; renderGallery(); }
  if (event.key === 'ArrowRight' && activeIndex < activeGallery.items.length - 1) { activeIndex += 1; renderGallery(); }
});
