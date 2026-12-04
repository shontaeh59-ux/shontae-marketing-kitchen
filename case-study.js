const frameworkContent = {
  transformation: {
    label: 'Framework 01',
    title: 'Transformation',
    copy: 'Begin with a stressful uniform moment, then show how ABU creates a calmer and more comfortable routine.',
    audience: 'Busy parents',
    payoff: 'Recognition and emotional relief',
    hook: '“Old uniform mornings vs. ABU mornings.”',
    execution: 'A split-screen Reel: stiff waistband and morning resistance on one side; stretch, movement, and an on-time exit on the other.',
    image: '../assets/case-studies/abu/mood-transformation.png',
    alt: 'Transformation content framework mood board'
  },
  day: {
    label: 'Framework 02',
    title: 'Day in the Life',
    copy: 'Follow one uniform through class, lunch, recess, and after-school activity to make comfort and durability visible.',
    audience: 'Parents + school decision makers',
    payoff: 'Believable product proof',
    hook: '“Can one school uniform handle this entire day?”',
    execution: 'A fast-cut Reel follows class, lunch, recess, and after-school activity with fabric callouts and a final end-of-day fit check.',
    image: '../assets/case-studies/abu/mood-day-in-life.png',
    alt: 'Day in the Life content framework mood board'
  },
  educational: {
    label: 'Framework 03',
    title: 'Educational',
    copy: 'Use clear questions, demonstrations, and practical guidance to help families make a more informed uniform choice.',
    audience: 'Parents + school decision makers',
    payoff: 'Trust and saveable value',
    hook: '“Three things to check before buying a school uniform.”',
    execution: 'A saveable carousel or text-led Reel demonstrates stretch, seams, breathability, and wash durability with one proof point per frame.',
    image: '../assets/case-studies/abu/mood-educational.png',
    alt: 'Educational content framework mood board'
  }
};

document.querySelectorAll('[data-framework]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = frameworkContent[button.dataset.framework];
    document.querySelectorAll('[data-framework]').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    const image = document.querySelector('#framework-image');
    image.src = content.image;
    image.alt = content.alt;
    document.querySelector('#framework-label').textContent = content.label;
    document.querySelector('#framework-title').textContent = content.title;
    document.querySelector('#framework-copy').textContent = content.copy;
    document.querySelector('#framework-audience').textContent = content.audience;
    document.querySelector('#framework-payoff').textContent = content.payoff;
    document.querySelector('#framework-hook').textContent = content.hook;
    document.querySelector('#framework-execution').textContent = content.execution;
    document.querySelector('.framework-proof').animate(
      [{ opacity: 0.45, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 280, easing: 'ease-out' }
    );
  });
});
