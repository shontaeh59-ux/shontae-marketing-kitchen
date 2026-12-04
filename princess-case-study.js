const formatContent = {
  reel: {
    stage: 'Stage · Awareness', title: 'Hero Reel',
    description: 'A quick outfit-build video gives the look motion and personality before asking the audience to shop.',
    opening: 'Close-up of the jacket zipper, then a fast full-look tease.',
    middle: 'Bag, belt, denim cuff, and shoe details land on the beat.',
    cta: '“Save the look—shop with my code [CODE].”',
    time: '0–2s', headline: 'The fall outfit currently living in my head', frames: 'Hook → pieces on beat → full-look reveal → code frame'
  },
  carousel: {
    stage: 'Stage · Consideration', title: 'Style carousel',
    description: 'A swipeable breakdown helps the audience inspect the styling, save the outfit, and decide which pieces fit their wardrobe.',
    opening: 'Slide 1: strongest full-look image with a concise outfit title.',
    middle: 'Slides 2–6: jacket, jeans, bag, belt, and shoes with one styling note each.',
    cta: 'Final slide: “Save this fall formula + shop with [CODE].”',
    time: '1–7', headline: 'The espresso fall formula', frames: 'Full look → five item cards → save-and-shop close'
  },
  stories: {
    stage: 'Stage · Conversion', title: 'Story sequence',
    description: 'Stories answer last-mile questions and place the shopping action next to the product recommendation.',
    opening: 'Frame 1: outfit reveal with a “Which piece?” poll.',
    middle: 'Frames 2–4: detail shots, fit note, product links, and honest styling commentary.',
    cta: 'Frame 5: code reminder, link sticker, disclosure, and urgency line.',
    time: '5 frames', headline: 'Tap through the look', frames: 'Poll → details → fit note → links → code reminder'
  }
};

document.querySelectorAll('[data-format]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = formatContent[button.dataset.format];
    document.querySelectorAll('[data-format]').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#format-stage').textContent = content.stage;
    document.querySelector('#format-title').textContent = content.title;
    document.querySelector('#format-description').textContent = content.description;
    document.querySelector('#format-opening').textContent = content.opening;
    document.querySelector('#format-middle').textContent = content.middle;
    document.querySelector('#format-cta').textContent = content.cta;
    document.querySelector('#format-visual').innerHTML = `<span>${content.time}</span><b>${content.headline}</b><i>${content.frames}</i>`;
    document.querySelector('.format-board').animate([{ opacity: .55, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
  });
});
