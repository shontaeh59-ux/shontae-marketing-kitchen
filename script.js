const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const ingredientContent = {
  brand: { number: 'Skill No. 01', imageClass: 'tool-bowl', tool: 'The mixing bowl', title: 'Brand strategy', copy: 'Clarifies the audience, position, message, and creative direction before execution begins.', result: 'Focus · distinction · consistency', status: 'Complete case study', project: 'ABU Brand Strategy + Content System', proof: 'Competitive research, audience personas, brand positioning, three content frameworks, campaign assets, and a final strategy pitch.', tools: ['Canva', 'CapCut', 'Premiere Pro'], projectKey: 'tiktok' },
  content: { number: 'Skill No. 02', imageClass: 'tool-whisk', tool: 'The whisk + spoon', title: 'Content marketing', copy: 'Combines platform behavior, brand voice, and audience needs into content people want to engage with.', result: 'Relevance · rhythm · connection', status: 'Complete case study', project: 'Melanin in Medicine Content + Engagement', proof: 'Three campaign concepts, distinct brand kits, audience-focused copy, and Instagram performance translated into clear marketing decisions.', tools: ['Canva', 'Instagram Insights', 'Copywriting'], projectKey: 'melanin' },
  analytics: { number: 'Skill No. 03', imageClass: 'tool-cup', tool: 'The measuring cup', title: 'Analytics', copy: 'Measures patterns, compares signals, and translates findings into a smarter marketing decision.', result: 'Clarity · evidence · direction', status: 'Complete case study', project: 'Baja Llama Competitor Analysis', proof: 'A 30+ brand research funnel with competitor clusters, a verified score comparison, SWOT analysis, and three strategic recommendations.', tools: ['Excel', 'Google Sheets', 'PowerPoint'], projectKey: 'baja' },
  commerce: { number: 'Skill No. 04', imageClass: 'tool-tray', tool: 'The serving tray', title: 'E-commerce', copy: 'Connects product storytelling, customer behavior, and the digital buying journey.', result: 'Discovery · experience · conversion', status: 'Complete planned campaign', project: 'Princess Polly Affiliate Campaign', proof: 'One fall outfit translated into a Reel, carousel, Stories, conversion copy, a shopper-journey map, and a pre-launch measurement plan.', tools: ['Instagram', 'Aspire', 'Copywriting'], projectKey: 'princess' },
  outbound: { number: 'Skill No. 05', imageClass: 'tool-timer', tool: 'The kitchen timer', title: 'Outbound marketing', copy: 'Plans timely, targeted touchpoints that move an audience from awareness to action.', result: 'Timing · clarity · follow-through', status: 'Complete campaign simulation', project: 'LoopHouse Outbound Campaign', proof: 'A fictional B2B campaign with an ideal customer profile, prospect score, four-touch sequence, workflow, and transparent measurement model.', tools: ['CRM Strategy', 'Email', 'LinkedIn'], projectKey: 'outbound' },
  creative: { number: 'Skill No. 06', imageClass: 'tool-kit', tool: 'The chef’s toolkit', title: 'Creative tools', copy: 'Moves comfortably between social-first creative, spreadsheet analysis, and no-code experimentation.', result: 'Curiosity · range · execution', status: 'Creative lab', project: 'A Little Outside the Recipe', proof: 'A visual collection of CapCut Reel spaces, an academic Excel analysis, and a working Landbot conversation flow.', tools: ['CapCut', 'Excel', 'Landbot'], projectKey: 'creative' }
};

let activeIngredient = 'brand';

document.querySelectorAll('.ingredient').forEach((button) => {
  button.addEventListener('click', () => {
    activeIngredient = button.dataset.ingredient;
    const content = ingredientContent[activeIngredient];
    document.querySelectorAll('.ingredient').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#ingredient-number').textContent = content.number;
    const selectedIcon = document.querySelector('#ingredient-icon');
    selectedIcon.className = `tool-photo ${content.imageClass}`;
    selectedIcon.innerHTML = '<img src="assets/illustrations/marketing-kitchen-hero.png" alt="">';
    document.querySelector('#ingredient-tool').textContent = content.tool;
    document.querySelector('#ingredient-title').textContent = content.title;
    document.querySelector('#ingredient-copy').textContent = content.copy;
    document.querySelector('#ingredient-result').textContent = content.result;
    document.querySelector('#ingredient-project').textContent = content.project;
    document.querySelector('#ingredient-proof').textContent = content.proof;
    document.querySelector('#ingredient-status').textContent = content.status;
    document.querySelector('#ingredient-tools').innerHTML = content.tools.map((tool) => `<b>${tool}</b>`).join('');
    const caseStudyLinks = {
      brand: 'case-studies/abu-brand-strategy.html',
      content: 'case-studies/melanin-in-medicine-content.html',
      analytics: 'case-studies/baja-llama-analytics.html',
      commerce: 'case-studies/princess-polly-campaign.html',
      outbound: 'case-studies/outbound-campaign-simulation.html',
      creative: 'case-studies/creative-tools.html'
    };
    document.querySelector('#ingredient-project-link').href = caseStudyLinks[activeIngredient] || '#ingredients';
    document.querySelector('.ingredient-detail').animate(
      [{ opacity: .3, transform: 'translateX(7px)' }, { opacity: 1, transform: 'translateX(0)' }],
      { duration: 250, easing: 'ease-out' }
    );
  });
});

document.querySelectorAll('[data-featured-skill]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector(`[data-ingredient="${button.dataset.featuredSkill}"]`)?.click();
    document.querySelector('.ingredient-ledger')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

const recipeContent = {
  social: ['Mockup course 01', 'Social campaign', 'Ready Before the Bus Comes.', 'An unofficial e.l.f. Cosmetics campaign concept that turns one college-morning insight into a Reel, carousel, Stories, UGC prompt, rollout, and measurement plan.', ['Five-minute Reel concept', 'Interactive content system', 'Caption, calendar + KPIs'], '“Five products, one student insight, and a complete social system.”', 'case-studies/elf-social-campaign.html'],
  dashboard: ['Mockup course 02', 'Analytics main course', 'Spotify: The Discovery Loop.', 'A simulated Gen Z listening analysis that connects discovery behavior, playlists, social actions, and retention to four focused marketing decisions.', ['Transparent simulated dataset', 'Four insight visualizations', 'Segments, tests + recommendations'], '“The goal is not more discovery. It is discovery that comes back.”', 'case-studies/spotify-gen-z-analytics.html'],
  brand: ['Mockup course 03', 'Brand strategy chef’s special', 'Letterboxd: Beyond the Log.', 'An independent strategy concept that expands Letterboxd from recording taste to guiding the next watch—through a decision assistant and a dedicated TV experience.', ['Brand challenge + consumer insight', 'Personalized feature mockups', 'Phased recommendation roadmap'], '“Turn a memory of taste into momentum for taste.”', 'case-studies/letterboxd-discovery-strategy.html']
};

document.querySelectorAll('.recipe-tab').forEach((button) => {
  button.addEventListener('click', () => {
    const content = recipeContent[button.dataset.recipe];
    document.querySelectorAll('.recipe-tab').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#recipe-number').textContent = content[0];
    document.querySelector('#recipe-script').textContent = content[1];
    document.querySelector('#recipe-title').textContent = content[2];
    document.querySelector('#recipe-copy').textContent = content[3];
    document.querySelector('#recipe-list').innerHTML = content[4].map((item) => `<li>${item}</li>`).join('');
    document.querySelector('#recipe-note').textContent = content[5];
    const recipeLink = document.querySelector('#recipe-link');
    recipeLink.hidden = !content[6];
    if (content[6]) recipeLink.href = content[6];
  });
});

const projectContent = {
  tiktok: { label: 'Existing work · Brand strategy', title: 'ABU Brand Strategy + Content System', status: 'Case study complete', description: 'A social-first brand position translating uniform comfort features into easier mornings, confident children, and dependable school partnerships.', details: ['Competitive context', 'Audience tensions', 'Three content frameworks', 'Measurement plan'], brief: 'Give ABU a more memorable social position and a repeatable way to prove it.', audience: 'Busy, quality-conscious parents and school community decision makers.', method: 'Research, positioning, mood boards, content frameworks, static concepts, short-form briefs, and KPI planning.', decision: 'Organize the brand around comfort as the bridge between school polish and real family routines.', results: ['1 strategy system', '3 repeatable content series', '3 static campaign assets', '3 short-form execution briefs'], deliverables: ['Strategy deck', 'Mood boards', 'Static assets', 'Video concepts'], note: 'The published case study separates completed strategy and static work from the remaining final video exports.' },
  melanin: { label: 'Existing work · Content marketing', title: 'Melanin in Medicine Content Campaigns', status: 'Case study complete', description: 'Three campaign concepts show how a consistent pink-and-yellow identity can support discovery, action, and ongoing student engagement.', details: ['Campaign concepts', 'Visual systems', 'Copywriting', 'Performance interpretation'], brief: 'Make informational student content noticeable, warm, and actionable in crowded feeds.', audience: 'UNC Greensboro students interested in health, medicine, professional development, and community.', method: 'Define one objective per campaign, design the creative system, publish the content, and interpret the resulting signals.', decision: 'Match each format to a distinct job: awareness, conversion, or engagement.', results: ['Three campaign examples', 'Campaign-specific metrics', 'Strategic takeaway for each post'], deliverables: ['Campaign concepts', 'Static assets', 'Copy', 'Performance analysis'], note: 'Account-level context and campaign-level performance are clearly separated in the full case study.' },
  baja: { label: 'Existing work · Analytics', title: 'Baja Llama Competitor Analysis', status: 'Case study complete', description: 'A structured competitive analysis that narrows more than 30 screened brands into three deep dives and three evidence-linked strategic moves.', details: ['30+ brands screened', 'Three competitor types', 'Comparable deep dives', 'Strategic recommendations'], brief: 'Identify where Baja Llama can build the strongest defensible position across direct, adjacent, and influencer-led competition.', audience: 'A brand team deciding how to distinguish its offer in a crowded outdoor and lifestyle market.', method: 'Sort brands by product overlap, price, narrative fit, audience relevance, visual identity, and storytelling approach.', decision: 'Borrow useful market patterns without copying another brand’s identity.', results: ['Market map', 'Three systematic deep dives', 'Research-linked SWOT', 'Three directional recommendations'], deliverables: ['Research worksheet', 'Market map', 'SWOT', 'Final presentation'], note: 'The analysis uses public brand signals and supplied scoring data; recommendations are directional rather than causal.' },
  abu: { label: 'Existing work · Content marketing', title: 'ABU Social Content Playbook', status: 'Strategy and concepts complete', description: 'A coordinated social system connecting ABU’s audience tensions to three repeatable series across Instagram and TikTok.', details: ['Positioning', 'Content pillars', 'Static posts', 'Short-form briefs'], brief: 'Turn one brand promise into a repeatable content system rather than a collection of unrelated posts.', audience: 'Parents seeking comfortable, durable school uniforms and school partners who need a dependable vendor.', method: 'Use Transformation, Day in the Life, and Educational frameworks to assign each social format a clear job.', decision: 'Lead awareness with transformation, engagement with movement-led proof, and consideration with useful product guidance.', results: ['3 static designs', '3 content series', '3 short-form execution briefs', 'KPI decision plan'], deliverables: ['Content playbook', 'Post designs', 'Video briefs', 'Measurement plan'], note: 'Final video exports are the remaining production step; the strategy and execution plans are complete.' },
  dashboard: { label: 'Exploratory practice · Analytics', title: 'Content Pattern Dashboard', status: 'Exploratory concept', description: 'A future dashboard exercise for translating coded content observations into an accessible decision view.', details: ['Public sample', 'Content coding', 'Pattern charts', 'Recommendations'], brief: 'Show how content observations can become a structured marketing decision.', audience: 'A marketing team that needs a quick view of recurring creative patterns.', method: 'Use a public sample, define transparent categories, visualize patterns, and separate observation from inference.', decision: 'Only make recommendations supported by the selected sample.', results: ['Planned public dataset', 'Defined analysis approach', 'Decision-focused output'], deliverables: ['Clean dataset', 'Dashboard', 'Insight summary', 'Recommendation page'], note: 'This exploratory concept remains secondary to the completed Spotify and Baja Llama analytics case studies.' },
  princess: { label: 'Planned campaign · E-commerce', title: 'Princess Polly Affiliate Campaign', status: 'Campaign plan complete', description: 'A planned affiliate campaign that turns one cohesive fall outfit into three coordinated content formats, a shopping journey, and a pre-launch measurement framework.', details: ['Hero outfit', 'Three content formats', 'Caption strategy', 'Measurement plan'], brief: 'Use honest product storytelling and a clear affiliate path to move viewers from inspiration to a shoppable decision.', audience: 'Trend-aware college shoppers who discover outfits socially, save styling ideas, and want a low-friction path to the product.', method: 'Assign the Reel, carousel, and Stories distinct funnel jobs; connect each format to one CTA and one KPI set.', decision: 'Use one hero look across three executions so the message stays consistent while each touchpoint answers a different shopping question.', results: ['1 hero outfit planned', '3 formats storyboarded', 'Post-launch results pending'], deliverables: ['Reel storyboard', 'Carousel plan', 'Story sequence', 'Caption + KPI scorecard'], note: 'This case study is labeled as planned work. Actual platform and Aspire results will be added after launch.' },
  outbound: { label: 'Self-initiated simulation · Outbound marketing', title: 'LoopHouse Outbound Campaign', status: 'Simulation complete', description: 'A fictional B2B campaign applying certification learning to audience targeting, relevance research, multi-touch messaging, and measurement planning.', details: ['Ideal customer profile', 'Prospect scoring', 'Four-touch sequence', 'Measurement model'], brief: 'Create a useful outbound sequence for one clearly defined audience and offer.', audience: 'Owners and marketing leads at independent boutique fitness studios with observable growth and retention signals.', method: 'Qualify fit, verify a relevant trigger, write a concise cross-channel sequence, and define the decision metrics before launch.', decision: 'Lead with a useful retention audit rather than a product demo so the first ask matches the stage of the relationship.', results: ['50-prospect planning model', '4-touch sequence', 'Projected metrics clearly labeled'], deliverables: ['Target profile', 'Prospect scorecard', 'Email + LinkedIn copy', 'Measurement plan'], note: 'LoopHouse, all prospects, and all projected metrics are fictional and used only to demonstrate applied strategy.' },
  email: { label: 'Exploratory practice · Inbound + outreach', title: 'Melanin in Medicine Event Funnel', status: 'Planning framework', description: 'A reusable communication path for moving one campus event from awareness to RSVP, attendance, and follow-up.', details: ['Promotion timeline', 'Email copy', 'Social story', 'RSVP follow-up'], brief: 'Create a coordinated communication path for one community event.', audience: 'Students interested in health, medicine, and community-building opportunities.', method: 'Assign every touchpoint one purpose and keep the call to action consistent across the journey.', decision: 'Use this framework only when a suitable event and shareable outcomes are available.', results: ['Four-touch planning model', 'Channel roles', 'Measurement framework'], deliverables: ['Announcement', 'Reminder email', 'Social story', 'Follow-up message'], note: 'This framework remains secondary to the completed Melanin in Medicine content case study.' },
  creative: { label: 'Existing work · Creative tools', title: 'A Little Outside the Recipe', status: 'Creative lab published', description: 'A collection showing range across short-form execution planning, spreadsheet analysis, and no-code conversation design.', details: ['Video execution briefs', 'Excel analysis', 'Landbot flow', 'Interactive galleries'], brief: 'Show how I learn new tools and turn them into clear, usable outputs.', audience: 'Recruiters and marketing teams looking for creative range and technical curiosity.', method: 'Frame each artifact around the problem, the tool choice, and what the final output demonstrates.', decision: 'Keep the section selective so range does not compete with the primary case studies.', results: ['3 vertical edit briefs', '1 Excel analysis project', '1 interactive Landbot build'], deliverables: ['Video briefs', 'Workbook evidence', 'Chatbot preview', 'Workflow map'], note: 'Final CapCut exports can replace the edit briefs later without changing the page structure.' },
  emailSequence: { label: 'Self-initiated concept · Email marketing', title: 'SOLA Cloud Milk Lifecycle Sequence', status: 'Interactive sequence complete', description: 'A four-email lifecycle concept moving a fictional skincare audience from curiosity to connection, product launch, and a genuine promotional reminder.', details: ['Teaser', 'Welcome', 'Launch', 'Reminder'], brief: 'Show how four coordinated emails can move one audience through a clear journey.', audience: 'Skincare shoppers who value simple routines, thoughtful care, and approachable product education.', method: 'Give each email one journey role, one focused CTA, and a distinct visual shift while preserving a consistent brand world.', decision: 'Use urgency only when supported by a real promotional deadline, not invented scarcity.', results: ['4 interactive email designs', 'Sequence map', 'Subject and preheader copy', 'Creative rationale'], deliverables: ['Sequence map', 'Email copy', 'Interactive mockups', 'Creative rationale'], note: 'SOLA is a fictional portfolio brand created to demonstrate lifecycle strategy and email execution.' },
  googleData: { label: 'Credential · Google Data Analytics', title: 'Google Data Analytics Certificate', status: 'Credential earned', description: 'Training in the full analysis workflow, from defining a business question and preparing data to visualizing patterns and communicating a recommendation.', details: ['Ask', 'Prepare', 'Process', 'Analyze + share'], brief: 'Build a disciplined foundation for making evidence-based decisions.', audience: 'Stakeholders who need a clear answer rather than a spreadsheet without context.', method: 'Clean data, document assumptions, choose readable visualizations, and connect findings to the original question.', decision: 'Lead with the decision the evidence supports.', results: ['Verified Coursera credential', 'End-to-end analysis training', 'Recommendation-focused practice'], deliverables: ['Credential', 'Analysis workflow', 'Visualization practice', 'Recommendation framework'], note: 'The credential link is available in the Dessert Trolley section.' },
  googleDME: { label: 'Credential · Digital Marketing & E-Commerce', title: 'Google Digital Marketing & E-Commerce Certificate', status: 'Credential earned', description: 'Training across customer journeys, channel planning, e-commerce fundamentals, campaign measurement, and retention.', details: ['Customer journey', 'Channel planning', 'E-commerce', 'Measurement'], brief: 'Connect audience needs, marketing channels, and business goals across the customer journey.', audience: 'Digital customers moving from discovery to evaluation, action, and retention.', method: 'Match each channel and content choice to a journey stage and measurable objective.', decision: 'Give every touchpoint one clear job.', results: ['Verified Coursera credential', 'Cross-channel planning practice', 'Measurement foundation'], deliverables: ['Credential', 'Journey framework', 'Channel planning', 'KPI practice'], note: 'The credential link is available in the Dessert Trolley section.' },
  hubspotInbound: { label: 'Credential · HubSpot Inbound', title: 'HubSpot Inbound Marketing Certificate', status: 'Credential earned', description: 'Training in audience-centered content, conversion paths, lead nurturing, and relationship-focused marketing.', details: ['Audience need', 'Helpful content', 'Conversion path', 'Nurture'], brief: 'Create useful marketing that earns attention and supports the next step.', audience: 'People looking for relevant information before they are ready to make a larger commitment.', method: 'Map attraction, engagement, conversion, and relationship-building content.', decision: 'Match the CTA and nurture path to the audience’s stage.', results: ['Verified HubSpot credential', 'Inbound framework practice', 'Lifecycle thinking'], deliverables: ['Credential', 'Audience framework', 'Conversion path', 'Nurture logic'], note: 'The credential badge and verification link are available in the Dessert Trolley section.' }
};

const dialog = document.querySelector('#project-dialog');
const openProject = (projectKey) => {
  if (!dialog) return;
  const content = projectContent[projectKey];
  document.querySelector('#dialog-label').textContent = content.label;
  document.querySelector('#dialog-title').textContent = content.title;
  document.querySelector('#dialog-status').textContent = content.status;
  document.querySelector('#dialog-description').textContent = content.description;
  document.querySelector('#dialog-details').innerHTML = content.details.map((item) => `<span>${item}</span>`).join('');
  document.querySelector('#dialog-brief').textContent = content.brief;
  document.querySelector('#dialog-audience').textContent = content.audience;
  document.querySelector('#dialog-method').textContent = content.method;
  document.querySelector('#dialog-decision').textContent = content.decision;
  document.querySelector('#dialog-results').innerHTML = content.results.map((item) => `<li>${item}</li>`).join('');
  document.querySelector('#dialog-deliverables').innerHTML = content.deliverables.map((item) => `<span>${item}<small>Project artifact</small></span>`).join('');
  document.querySelector('#dialog-note').textContent = content.note;
  dialog.showModal();
};

document.querySelector('#ingredient-project-link').addEventListener('click', (event) => {
  if (activeIngredient === 'brand' || activeIngredient === 'content' || activeIngredient === 'analytics' || activeIngredient === 'commerce' || activeIngredient === 'outbound' || activeIngredient === 'creative') {
    return;
  }
  event.preventDefault();
  openProject(ingredientContent[activeIngredient].projectKey);
});
document.querySelectorAll('[data-project-open]').forEach((button) => button.addEventListener('click', () => {
  if (button.dataset.projectOpen === 'emailSequence') {
    openEmailPreview(activeDrink, button);
    return;
  }
  openProject(button.dataset.projectOpen);
}));
document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const drinkContent = {
  aperitif: ['Pour 01 · Teaser', 'Teaser Email', 'Build anticipation for Cloud Milk Barrier Cream with a mysterious first look that reveals the feeling before the full product.', 'Curiosity', 'Get first access', 'Partial product reveal · soft gradients · anticipation'],
  cocktail: ['Pour 02 · Welcome', 'Welcome Email', 'Welcome a new subscriber into SOLA with an approachable brand promise and one clear first step.', 'Connection', 'Explore SOLA', 'Brand philosophy · welcome offer · warm introduction'],
  vintage: ['Pour 03 · Launch', 'Launch Email', 'Reveal Cloud Milk as the newest addition to the SOLA routine and make product discovery effortless.', 'Conversion', 'Shop Cloud Milk', 'Full product reveal · routine features · dual CTA'],
  digestif: ['Pour 04 · Reminder', 'Reminder Email', 'Use a genuine promotional deadline to remind subscribers about their unused welcome offer—without fake scarcity.', 'Urgency', 'Use my 15% off', 'Deadline-led message · focused CTA · simple close']
};

const emailPreviewContent = {
  aperitif: { mode: 'teaser', step: '01 · Teaser', subject: 'Something soft is coming.', preheader: 'Your routine is about to get a little cloudier.', eyebrow: 'Cloud Milk · Coming Soon', headline: 'YOUR SOFTER SIDE IS COMING.', body: 'Something new is joining the SOLA routine. Lightweight comfort, a cloud-soft feel, and a little more love for your skin barrier.', cta: 'Get first access', purpose: 'Curiosity', rationale: 'The first touch withholds the full product reveal, using soft shadows and cropped packaging to earn attention before asking for product consideration.' },
  cocktail: { mode: 'welcome', step: '02 · Welcome', subject: 'Welcome to your softer side.', preheader: 'Your SOLA routine starts here.', eyebrow: 'A softer routine starts here', headline: 'WELCOME TO SOLA.', body: 'Skincare doesn’t have to feel complicated. SOLA is about simple routines, thoughtful formulas, and making everyday care feel a little softer.', cta: 'Explore SOLA', purpose: 'Connection', rationale: 'The welcome touch introduces the brand promise, gives new subscribers a clear benefit, and reduces friction with one simple path into the SOLA world.' },
  vintage: { mode: 'launch', step: '03 · Launch', subject: 'Meet Cloud Milk. ☁️', preheader: 'The wait is over.', eyebrow: 'The newest addition to your routine', headline: 'MEET CLOUD MILK.', body: 'The newest addition to the SOLA routine has arrived. Cloud Milk Barrier Cream is a lightweight, comforting moisturizer designed as an easy final step in an everyday skincare routine.', cta: 'Shop Cloud Milk', purpose: 'Conversion', rationale: 'The launch touch delivers the strongest product reveal, clarifies the everyday role of Cloud Milk, and gives interested subscribers both a direct purchase path and a lower-commitment routine path.' },
  digestif: { mode: 'reminder', step: '04 · Reminder', subject: 'Your 15% welcome offer ends tonight.', preheader: 'One last reminder from SOLA.', eyebrow: 'Offer ends tonight', headline: 'A SOFT REMINDER.', body: 'Your SOLA welcome offer is almost gone. Use your 15% welcome offer before midnight and discover Cloud Milk along with the rest of the SOLA routine.', cta: 'Use my 15% off', purpose: 'Urgency', rationale: 'The final touch creates urgency only through the stated promotional deadline, keeping the message focused without fake inventory or customer-behavior claims.' }
};

const emailPreviewDialog = document.querySelector('#email-preview-dialog');
let activeDrink = 'aperitif';
let emailPreviewTrigger = null;
const productVisual = '<div class="sola-product-stage" aria-label="Stylized Cloud Milk Barrier Cream product mockup"><i class="cloud cloud-a"></i><i class="cloud cloud-b"></i><div class="sola-jar"><span>Cloud Milk</span><b>SOLA</b><small>Barrier Cream</small></div></div>';
const emailExtras = {
  teaser: '<p class="sola-coming-soon">Cloud Milk <span>Coming Soon</span></p>',
  welcome: '<div class="sola-offer"><strong>15% OFF</strong><span>Your first order</span></div><div class="sola-pillars"><span>Simple routines</span><span>Thoughtful care</span><span>Everyday comfort</span></div>',
  launch: '<div class="sola-features"><span>Cloud-soft texture</span><span>Lightweight comfort</span><span>Made for your everyday routine</span></div><button class="sola-secondary" type="button" tabindex="-1">Discover the routine</button>',
  reminder: '<div class="sola-offer reminder-offer"><strong>15% OFF</strong><span>Offer ends tonight</span></div>'
};
const renderSolaEmail = (preview) => {
  const visualFirst = preview.mode === 'teaser' || preview.mode === 'launch';
  const copy = `<div class="sola-email-copy"><p class="sola-eyebrow">${preview.eyebrow}</p><h3>${preview.headline}</h3><p>${preview.body}</p>${emailExtras[preview.mode]}<button class="sola-primary" type="button" tabindex="-1">${preview.cta}</button></div>`;
  return visualFirst ? `${productVisual}${copy}` : `${copy}${productVisual}`;
};
const openEmailPreview = (drinkKey, trigger) => {
  const preview = emailPreviewContent[drinkKey];
  emailPreviewTrigger = trigger || document.querySelector(`.drink[data-drink="${drinkKey}"]`);
  document.querySelector('#email-preview-pour').textContent = drinkContent[drinkKey][0];
  document.querySelector('#email-preview-subject').textContent = preview.subject;
  document.querySelector('#email-preview-preheader').textContent = preview.preheader;
  document.querySelector('#email-preview-purpose').textContent = preview.purpose;
  document.querySelector('#email-preview-rationale').textContent = preview.rationale;
  document.querySelector('#email-preview-title').textContent = `SOLA ${preview.mode} email preview`;
  const emailDesign = document.querySelector('#sola-email-design');
  emailDesign.className = `sola-email ${preview.mode}`;
  emailDesign.querySelector('.sola-email-header span').textContent = preview.step;
  document.querySelector('#sola-email-content').innerHTML = renderSolaEmail(preview);
  emailPreviewDialog.showModal();
};

document.querySelector('.email-preview-close').addEventListener('click', () => emailPreviewDialog.close());
emailPreviewDialog.addEventListener('click', (event) => { if (event.target === emailPreviewDialog) emailPreviewDialog.close(); });
emailPreviewDialog.addEventListener('close', () => emailPreviewTrigger?.focus());

document.querySelectorAll('.drink').forEach((button) => {
  button.addEventListener('click', () => {
    activeDrink = button.dataset.drink;
    const content = drinkContent[button.dataset.drink];
    document.querySelectorAll('.drink').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#drink-number').textContent = content[0];
    document.querySelector('#drink-title').textContent = content[1];
    document.querySelector('#drink-copy').textContent = content[2];
    document.querySelector('#drink-purpose').textContent = content[3];
    document.querySelector('#drink-cta').textContent = content[4];
    document.querySelector('#drink-proof').textContent = content[5];
    openEmailPreview(activeDrink, button);
  });
});

const experienceContent = {
  mlt: ['Professional development', 'MLT Career Prep Fellow', 'Selected from 3,000+ applicants for an 18+ month leadership program built around business case studies, strategic communication, mentorship, and professional development.', ['Problem solving', 'Strategic communication', 'Collaboration']],
  princess: ['Brand experience', 'Princess Polly Brand Ambassador', 'Create social content aligned with campaign briefs, audience interests, visual identity, and brand voice as a CAP Affiliate for the 2026–2027 program.', ['Campaign briefs', 'Brand voice', 'Social content']],
  melanin: ['Community leadership', 'Melanin in Medicine Social Coordinator', 'Plan social events and member-engagement initiatives, coordinate with the executive board, and communicate programs in ways that encourage participation.', ['Event promotion', 'Community building', 'Content planning']],
  bryan: ['Student leadership', 'Bryan School Ambassador', 'Represent the Bryan School through recruitment events, campus tours, information sessions, and student-facing conversations with prospective students.', ['Public speaking', 'Recruitment', 'Relationship building']],
  spartan: ['Leadership development', 'Spartan Leadership Challenge', 'Completed the Bronze program through five workshops, 10 service hours, five professional-development experiences, reflections, and a personal leadership vision; now continuing toward Silver.', ['Reflection', 'Service', 'Goal setting']]
};

document.querySelectorAll('.experience-card').forEach((button) => {
  button.addEventListener('click', () => {
    const content = experienceContent[button.dataset.experience];
    document.querySelectorAll('.experience-card').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    document.querySelector('#experience-label').textContent = content[0];
    document.querySelector('#experience-title').textContent = content[1];
    document.querySelector('#experience-copy').textContent = content[2];
    document.querySelector('#experience-skills').innerHTML = content[3].map((skill) => `<span>${skill}</span>`).join('');
  });
});

document.querySelectorAll('[data-current-direction]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#current-track').scrollBy({ left: Number(button.dataset.currentDirection) * 430, behavior: 'smooth' });
  });
});

// Support standard arrow-key navigation across every interactive tab group.
document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
  tablist.addEventListener('keydown', (event) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0 || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = currentIndex;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .1 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();
