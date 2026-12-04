const brandKits = {
  mimonade: {
    number: 'Brand recipe 01',
    title: 'MIMonade Stand',
    display: 'MIMonade',
    subline: 'Bright, sweet, and easy to spot.',
    copy: 'A lemonade-stand concept turns a fundraiser announcement into a memorable seasonal campaign while keeping the event information readable.',
    fonts: 'Lato',
    cues: 'Striped awning · illustrated drinks · lemons · sparkle accents',
    colors: ['#e45d7f', '#d16b81', '#b34b61', '#b14d61', '#ff88a9', '#ff9cab', '#ffd815', '#f5e386', '#ffd9d9', '#ffffff']
  },
  wellness: {
    number: 'Brand recipe 02',
    title: 'Welcome Back Wellness',
    display: 'Wellness',
    subline: 'Reset. Refresh. Reconnect.',
    copy: 'A softer wellness campaign combines Pilates, matcha, and connection in one coordinated event identity built for a September carousel.',
    fonts: 'Gladiola · Brice Bold Condensed · Hammersmith One',
    cues: 'Ribbon headline · pinned cards · wellness illustrations · radiating background',
    colors: ['#ff4fa3', '#e83e8c', '#f45ba1', '#f45ca1', '#aa004d', '#de6e9d', '#ffadce', '#fdafcd', '#f4b3cc', '#c96b8f', '#f5b3cc', '#f7b2cc', '#c16487', '#f6b3cc', '#bf718e', '#fd7c9b', '#f4829c', '#d9919f', '#799b19', '#517a0c', '#ffffff', '#111111', '#010101', '#000000']
  },
  membership: {
    number: 'Brand recipe 03',
    title: 'Membership Applications',
    display: 'Join MIM',
    subline: 'Deadline extended.',
    copy: 'A direct response-style announcement uses bold condensed type, a real community photo, and a single deadline-driven call to action.',
    fonts: 'Barlow Condensed · Granaina · Open Sans',
    cues: 'Group photography · editorial cutout type · high-contrast deadline label',
    colors: ['#ff7ab5', '#ff4f9a', '#ff6ea9', '#f6c4d8', '#f9dbe6', '#fff1ea', '#ffffff']
  }
};

const kitButtons = document.querySelectorAll('[data-kit]');
const swatches = document.querySelector('#kit-swatches');
const codes = document.querySelector('#palette-codes');
const toggle = document.querySelector('#palette-toggle');

function renderKit(key) {
  const kit = brandKits[key];
  document.querySelector('#kit-number').textContent = kit.number;
  document.querySelector('#kit-title').textContent = kit.title;
  document.querySelector('#kit-display').textContent = kit.display;
  document.querySelector('#kit-subline').textContent = kit.subline;
  document.querySelector('#kit-copy').textContent = kit.copy;
  document.querySelector('#kit-fonts').textContent = kit.fonts;
  document.querySelector('#kit-cues').textContent = kit.cues;
  document.querySelector('#kit-sample').dataset.kitStyle = key;
  swatches.innerHTML = kit.colors.slice(0, 8).map((color) => `<span class="swatch" style="background:${color}" title="${color}" aria-label="${color}"></span>`).join('');
  codes.textContent = kit.colors.join(' · ');
  codes.hidden = true;
  toggle.textContent = 'Show every color code';
  toggle.setAttribute('aria-expanded', 'false');
}

kitButtons.forEach((button) => {
  button.addEventListener('click', () => {
    kitButtons.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    renderKit(button.dataset.kit);
  });
});

toggle.addEventListener('click', () => {
  const willShow = codes.hidden;
  codes.hidden = !willShow;
  toggle.textContent = willShow ? 'Hide full color list' : 'Show every color code';
  toggle.setAttribute('aria-expanded', String(willShow));
});

renderKit('mimonade');
