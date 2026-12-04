const clusterContent = {
  direct: {
    label: 'Closest comparison set',
    title: 'Direct competitors',
    brands: ['Chubbies', 'Roark', 'Howler Brothers', 'Rhythm Livin'],
    copy: 'These brands overlap most closely through travel, outdoor, casualwear, bold identity, or a strong lifestyle narrative.'
  },
  adjacent: {
    label: 'Category adjacency',
    title: 'Indirect competitors',
    brands: ['Tombolo', 'OAS', 'Farm Rio', 'L*Space', 'Indah'],
    copy: 'These brands compete for expressive resort, leisure, and vacation dressing without matching Baja Llama’s full adventure position.'
  },
  influencers: {
    label: 'Broader reference set',
    title: 'Market influencers',
    brands: ['Patagonia', 'PrAna', 'Cotopaxi', 'Outdoor Research', 'Smartwool'],
    copy: 'These category leaders shape expectations around outdoor credibility, product systems, purpose, and scale.'
  }
};

document.querySelectorAll('[data-cluster]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = clusterContent[button.dataset.cluster];
    document.querySelectorAll('[data-cluster]').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#cluster-label').textContent = content.label;
    document.querySelector('#cluster-title').textContent = content.title;
    document.querySelector('#cluster-brands').innerHTML = content.brands.map((brand) => `<span>${brand}</span>`).join('');
    document.querySelector('#cluster-copy').textContent = content.copy;
  });
});

const benchmarkContent = {
  tombolo: {
    label: 'Adjacent threat · Resort identity',
    title: 'Tombolo owns a distinctive visual world',
    lane: 'Cabana + resort',
    hook: 'Playful vintage',
    risk: 'Owns cabana whimsy',
    lesson: '“Make the story immediately shoppable.”',
    copy: 'Tombolo demonstrates how a tightly controlled visual universe can make a niche product category feel larger than the assortment itself.',
    borrow: 'A tightly controlled world that connects story, styling, and product',
    avoid: 'Drifting so far into resort nostalgia that adventure credibility disappears'
  },
  roark: {
    label: 'Direct threat · Travel storytelling',
    title: 'Roark turns every product into a journey',
    lane: 'Rugged travel',
    hook: 'Road-tested adventure',
    risk: 'Owns travel grit',
    lesson: '“Build the content system around journeys.”',
    copy: 'Roark is the closest verified directional comparison and a useful benchmark for extending travel storytelling across products, content, and community.',
    borrow: 'Journey-led content architecture, recurring destinations, and story continuity',
    avoid: 'Copying Roark’s rugged aesthetic instead of strengthening Baja Llama’s art-led voice'
  },
  howler: {
    label: 'Direct threat · Outdoor credibility',
    title: 'Howler Brothers blends art with utility',
    lane: 'Outdoor casual',
    hook: 'Surf, fish + trail art',
    risk: 'Owns outdoor authenticity',
    lesson: '“Let the artwork support—not replace—function.”',
    copy: 'Howler Brothers shows how illustration and cultural cues can live alongside clear product utility and a credible outdoor community.',
    borrow: 'A consistent link between original artwork, product utility, and community proof',
    avoid: 'Letting visual personality substitute for clear functional reasons to buy'
  }
};

document.querySelectorAll('[data-benchmark]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = benchmarkContent[button.dataset.benchmark];
    document.querySelectorAll('[data-benchmark]').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#benchmark-label').textContent = content.label;
    document.querySelector('#benchmark-title').textContent = content.title;
    document.querySelector('#benchmark-lane').textContent = content.lane;
    document.querySelector('#benchmark-hook').textContent = content.hook;
    document.querySelector('#benchmark-risk').textContent = content.risk;
    document.querySelector('#benchmark-lesson').textContent = content.lesson;
    document.querySelector('#benchmark-copy').textContent = content.copy;
    document.querySelector('#benchmark-borrow').textContent = content.borrow;
    document.querySelector('#benchmark-avoid').textContent = content.avoid;
  });
});
