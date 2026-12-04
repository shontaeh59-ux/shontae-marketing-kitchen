const touchContent = {
  intro: {
    channel: 'Email · Day 1', purpose: 'Earn relevance', to: '{{first_name}}, Studio Owner',
    subject: 'Quick idea for {{studio_name}}’s first 30 days',
    body: ['Hi {{first_name}},','I noticed {{verified growth signal}} at {{studio_name}}. That kind of momentum is exciting—but it can also make consistent new-member follow-up harder to manage.','LoopHouse helps boutique fitness teams turn attendance signals into timely, human check-ins without adding another spreadsheet.','I mapped a simple first-30-day retention flow for studios with an active intro offer. Open to a 15-minute walkthrough next week?','— Shontae']
  },
  social: {
    channel: 'LinkedIn · Day 3', purpose: 'Add recognition', to: '{{first_name}}, Founder',
    subject: 'Connection note',
    body: ['Hi {{first_name}}—I enjoyed seeing how {{studio_name}} is {{verified community or growth detail}}.','I work on retention ideas for boutique fitness teams and sent a short note about the first 30 days after an intro offer. No pitch needed here; I wanted to connect and follow your studio’s growth.','— Shontae']
  },
  value: {
    channel: 'Email · Day 7', purpose: 'Make it useful', to: '{{first_name}}, Studio Owner',
    subject: 'The 3 moments I would map first',
    body: ['Hi {{first_name}},','Following up with the three moments I would review first for {{studio_name}}: the welcome after visit one, the check-in after an attendance gap, and the invitation before an intro offer expires.','Those moments usually reveal whether follow-up feels timely or generic. I can share the one-page flow I drafted—even if LoopHouse is not a priority right now.','Worth sending over?','— Shontae']
  },
  close: {
    channel: 'Email · Day 12', purpose: 'Respect the signal', to: '{{first_name}}, Studio Owner',
    subject: 'Close the loop?',
    body: ['Hi {{first_name}},','I know retention systems may not be at the top of the list right now, so I’ll close the loop after this note.','If improving the first-30-day member experience becomes a priority later, I’m happy to share the audit framework. If someone else owns this at {{studio_name}}, I’d appreciate a point in the right direction.','Either way, wishing the team a strong season.','— Shontae']
  }
};

const tabs = document.querySelectorAll('.sequence-tabs button');
tabs.forEach((button) => button.addEventListener('click', () => {
  const item = touchContent[button.dataset.touch];
  tabs.forEach((tab) => { tab.classList.remove('active'); tab.setAttribute('aria-selected', 'false'); });
  button.classList.add('active');
  button.setAttribute('aria-selected', 'true');
  document.querySelector('#message-channel').textContent = item.channel;
  document.querySelector('#message-purpose').textContent = item.purpose;
  document.querySelector('#message-to').textContent = item.to;
  document.querySelector('#message-subject').textContent = item.subject;
  document.querySelector('#message-body').innerHTML = item.body.map((line) => `<p>${line}</p>`).join('');
  document.querySelector('.message-window').animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
}));
