const concepts = {
  decide: {
    deviceTitle: 'DECIDE', number: 'OPPORTUNITY 01', title: 'What Should I Watch?',
    summary: 'A guided decision tool that combines taste history with real-life context. Instead of another endless feed, it returns three confident options and explains why each one fits.',
    details: [['Inputs','Mood, time, company, streaming access'],['Output','Three ranked picks with a human-readable reason'],['Value','Turns stored taste into immediate utility']],
    content: '<p class="device-kicker">TONIGHT, SHONTAE WANTS…</p><h3>Something <em>smart + funny</em></h3><div class="choice-chips"><span>Under 2 hours</span><span>Solo watch</span><span>Not too heavy</span></div><div class="mini-posters"><i>SHARP<br>DIALOGUE</i><i>EASY<br>ENERGY</i><i>HIDDEN<br>GEM</i></div><span class="concept-cta">Show me 3 picks</span>'
  },
  tv: {
    deviceTitle: 'TV / SHOWS', number: 'OPPORTUNITY 02', title: 'A dedicated home for series',
    summary: 'A connected but distinct space for tracking seasons, episodes, and series progress—designed around the rhythm of television rather than copying film logging.',
    details: [['Structure','Series, seasons, episodes, progress'],['Identity','One profile with separate film and TV views'],['Value','Extends the taste graph across formats']],
    content: '<p class="device-kicker">SHONTAE’S WEEK IN TV</p><h3>Continue, discover,<br><em>talk about it.</em></h3><div class="tv-row"><i>S2<br>E4</i><div><strong>Continue the season</strong><span>38 min remaining</span><b>Resume →</b></div></div><div class="tv-row"><i>04<br>FRIENDS</i><div><strong>Friends are watching</strong><span>4 reviews in your circle</span><b>See the conversation →</b></div></div>'
  }
};

document.querySelectorAll('[data-concept]').forEach((button) => {
  button.addEventListener('click', () => {
    const item = concepts[button.dataset.concept];
    document.querySelectorAll('[data-concept]').forEach((tab) => { tab.classList.remove('active'); tab.setAttribute('aria-selected','false'); });
    button.classList.add('active'); button.setAttribute('aria-selected','true');
    document.querySelector('#device-title').textContent = item.deviceTitle;
    document.querySelector('#device-content').innerHTML = item.content;
    document.querySelector('#concept-number').textContent = item.number;
    document.querySelector('#concept-title').textContent = item.title;
    document.querySelector('#concept-summary').textContent = item.summary;
    document.querySelector('#concept-details').innerHTML = item.details.map(([term,description]) => `<div><dt>${term}</dt><dd>${description}</dd></div>`).join('');
  });
});
