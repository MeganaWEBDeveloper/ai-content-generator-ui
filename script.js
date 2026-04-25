/* ── NovaMind AI Content Generator ──────────────────────── */

// ── State ──────────────────────────────────────────────────
let activeType = 'blog';
let activeTone = 'professional';
let isGenerating = false;

// ── DOM References ─────────────────────────────────────────
const topicInput    = document.getElementById('topicInput');
const generateBtn   = document.getElementById('generateBtn');
const clearBtn      = document.getElementById('clearBtn');
const emptyState    = document.getElementById('emptyState');
const loader        = document.getElementById('loader');
const loaderText    = document.getElementById('loaderText');
const resultBlock   = document.getElementById('resultBlock');
const resultText    = document.getElementById('resultText');
const resultTypeBadge = document.getElementById('resultTypeBadge');
const wordCount     = document.getElementById('wordCount');
const copyBtn       = document.getElementById('copyBtn');
const regenerateBtn = document.getElementById('regenerateBtn');

// ── Tab Selections ─────────────────────────────────────────
document.querySelectorAll('.type-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeType = btn.dataset.type;
  });
});

document.querySelectorAll('.tone-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tone-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeTone = btn.dataset.tone;
  });
});

// ── Clear Button ───────────────────────────────────────────
topicInput.addEventListener('input', () => {
  clearBtn.classList.toggle('visible', topicInput.value.length > 0);
});

clearBtn.addEventListener('click', () => {
  topicInput.value = '';
  clearBtn.classList.remove('visible');
  topicInput.focus();
});

// ── Generate on Enter ──────────────────────────────────────
topicInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !isGenerating) generate();
});

generateBtn.addEventListener('click', () => {
  if (!isGenerating) generate();
});

regenerateBtn.addEventListener('click', () => {
  if (!isGenerating) generate();
});

// ── Copy to Clipboard ──────────────────────────────────────
copyBtn.addEventListener('click', async () => {
  const text = resultText.innerText;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      Copied!`;
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        Copy`;
      copyBtn.classList.remove('copied');
    }, 2200);
  } catch {
    // fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
});

// ── Loading Messages ───────────────────────────────────────
const loadingMessages = [
  'Analyzing topic…',
  'Crafting your content…',
  'Polishing sentences…',
  'Adding the finishing touches…',
  'Almost ready…'
];

// ── Main Generate Function ─────────────────────────────────
async function generate() {
  const topic = topicInput.value.trim();
  if (!topic) {
    topicInput.focus();
    topicInput.style.borderColor = 'var(--accent3)';
    topicInput.style.boxShadow = '0 0 0 3px rgba(240,111,170,0.15)';
    setTimeout(() => {
      topicInput.style.borderColor = '';
      topicInput.style.boxShadow = '';
    }, 1200);
    return;
  }

  isGenerating = true;
  generateBtn.disabled = true;

  // Show loader, hide others
  showState('loader');

  // Cycle loading messages
  let msgIndex = 0;
  loaderText.textContent = loadingMessages[0];
  const msgInterval = setInterval(() => {
    msgIndex = (msgIndex + 1) % loadingMessages.length;
    loaderText.textContent = loadingMessages[msgIndex];
  }, 900);

  // Simulate async API delay (400–1600ms)
  const delay = 1400 + Math.random() * 800;
  await sleep(delay);

  clearInterval(msgInterval);

  // Generate content
  const content = buildContent(topic, activeType, activeTone);

  // Show result
  showState('result');
  resultTypeBadge.textContent = typeLabel(activeType);
  await typewriterEffect(content);

  isGenerating = false;
  generateBtn.disabled = false;
}

// ── State Visibility ───────────────────────────────────────
function showState(state) {
  emptyState.hidden  = state !== 'empty';
  loader.hidden      = state !== 'loader';
  resultBlock.hidden = state !== 'result';
}

// ── Typewriter Effect ──────────────────────────────────────
async function typewriterEffect(text) {
  resultText.textContent = '';
  resultText.classList.add('typing-cursor');
  const words = text.split(' ');
  let displayed = '';
  for (let i = 0; i < words.length; i++) {
    displayed += (i === 0 ? '' : ' ') + words[i];
    resultText.textContent = displayed;
    // Faster for longer texts
    await sleep(text.length > 600 ? 14 : 22);
  }
  resultText.classList.remove('typing-cursor');
  // Update word count
  const count = words.length;
  wordCount.textContent = `${count} word${count !== 1 ? 's' : ''}`;
}

// ── Content Builder ────────────────────────────────────────
function buildContent(topic, type, tone) {
  const t = capitalize(topic);

  const toneMap = {
    professional: professionalContent,
    casual:       casualContent,
    persuasive:   persuasiveContent,
    witty:        wittyContent,
  };

  const typeMap = {
    blog:    blogTemplate,
    social:  socialTemplate,
    email:   emailTemplate,
    tagline: taglineTemplate,
  };

  return typeMap[type](t, toneMap[tone]);
}

// ── Templates ──────────────────────────────────────────────
function blogTemplate(topic, toneFactory) {
  const { intro, body, cta } = toneFactory(topic, 'blog');
  return `${topic}: ${intro}

${body}

${cta}`;
}

function socialTemplate(topic, toneFactory) {
  const { intro, body, cta } = toneFactory(topic, 'social');
  const hashtags = generateHashtags(topic);
  return `${intro}

${body}

${cta}

${hashtags}`;
}

function emailTemplate(topic, toneFactory) {
  const { intro, body, cta } = toneFactory(topic, 'email');
  return `Subject: ${intro}

Hi there,

${body}

${cta}

Best regards,
The NovaMind Team`;
}

function taglineTemplate(topic, toneFactory) {
  const { intro, body, cta } = toneFactory(topic, 'tagline');
  return `✦  "${intro}"

${body}

${cta}`;
}

// ── Tone Factories ─────────────────────────────────────────
function professionalContent(topic, type) {
  const intros = [
    `A Comprehensive Guide to ${topic}`,
    `Understanding ${topic}: Key Insights for Today`,
    `Why ${topic} Is Reshaping the Industry`,
    `The Strategic Importance of ${topic}`,
  ];
  const bodies = {
    blog: `In today's rapidly evolving landscape, ${topic} has become a critical driver of innovation and growth. Organizations that proactively embrace ${topic} gain a distinct competitive advantage — streamlining operations, improving outcomes, and building sustainable value over time.

Research consistently shows that businesses investing in ${topic} report measurable improvements in efficiency and stakeholder satisfaction. Whether you are just beginning your journey or looking to optimize an existing strategy, a structured approach to ${topic} is essential for long-term success.

Key pillars to consider include: clear goal-setting aligned with your core objectives, leveraging data-driven insights to inform decisions, fostering cross-functional collaboration, and maintaining adaptability as the environment around ${topic} continues to evolve.`,
    social: `Staying ahead in ${topic} requires more than effort — it requires strategy, clarity, and the right tools.\n\nHere are 3 professional insights to help you lead with confidence.`,
    email: `We wanted to share some important insights on ${topic} that can directly impact your results. Our team has compiled a concise overview of best practices and emerging trends to keep you ahead of the curve.`,
    tagline: `Elevating Excellence Through ${topic}`,
  };
  const ctas = {
    blog: `Ready to take your ${topic} strategy to the next level? Start by auditing your current approach, identifying gaps, and building a roadmap grounded in measurable outcomes.`,
    social: `💼 Follow for more expert insights on ${topic} and beyond.`,
    email: `Click below to access our full resource guide on ${topic} — designed to help you implement with confidence.\n\n→ Explore Resources`,
    tagline: `Partner with us. Perform with purpose.\n\n"${topic}: Where vision meets execution."`,
  };
  return { intro: pick(intros), body: bodies[type], cta: ctas[type] };
}

function casualContent(topic, type) {
  const intros = [
    `Let's Talk About ${topic}`,
    `${topic} — Here's What You Need to Know`,
    `The Real Deal with ${topic}`,
    `So You Want to Learn About ${topic}?`,
  ];
  const bodies = {
    blog: `Okay, let's be real — ${topic} doesn't have to be complicated. Whether you've been curious about it for a while or just stumbled across it today, you're in the right place.

Here's the thing: ${topic} is actually way more accessible than most people think. Once you get the basics down, it starts to click pretty naturally. The key is to just start somewhere — no need to wait until you feel fully "ready."

Some simple ways to get going with ${topic}: break it into small steps you can actually act on, find a community or resource that keeps things fun, and don't be afraid to experiment. Progress beats perfection every time.`,
    social: `Hot take: ${topic} is easier than everyone makes it sound. 🙌\n\nHere's a quick breakdown that actually makes sense.`,
    email: `Hey! Just wanted to drop a quick note about ${topic} — because honestly, it's something I think you'll find super useful right now.`,
    tagline: `${topic}, but Make It Simple`,
  };
  const ctas = {
    blog: `Give it a shot! Start small, stay consistent, and let ${topic} work for you. You've totally got this. 🙌`,
    social: `Drop a comment if this helped! And share with someone who needs to hear it. 👇`,
    email: `Hit reply if you have questions — I'm always happy to chat more about ${topic}. Talk soon!`,
    tagline: `No fluff. No jargon. Just ${topic} done right.`,
  };
  return { intro: pick(intros), body: bodies[type], cta: ctas[type] };
}

function persuasiveContent(topic, type) {
  const intros = [
    `Why ${topic} Is the Opportunity You Can't Ignore`,
    `The Case for ${topic}: Act Before It's Too Late`,
    `${topic} Will Change Everything — Here's Why`,
    `Stop Waiting: ${topic} Is Your Competitive Edge`,
  ];
  const bodies = {
    blog: `The window is open — but it won't stay that way forever. ${topic} is not just a trend. It is a fundamental shift that is separating forward-thinking individuals and businesses from those who are falling behind right now.

Consider this: every day spent without a clear strategy around ${topic} is a day your competitors are gaining ground. The data is undeniable. The momentum is accelerating. And the cost of inaction is higher than most people realize until it is too late.

You don't need to be an expert to start. You just need to make a decision. Those who commit to ${topic} today will be the ones setting the standard tomorrow — not following it.`,
    social: `⚡ ${topic} is the edge you've been looking for.\n\nWhile others hesitate, top performers are already acting. Don't be the one who waits and wonders.`,
    email: `I'll be direct: if ${topic} isn't already on your radar, it needs to be now. The organizations acting on this today are already seeing real results — and the gap is growing.`,
    tagline: `Lead the Change. Own ${topic}.`,
  };
  const ctas = {
    blog: `Don't let hesitation be the reason you miss this. Take one concrete step toward ${topic} today — your future self will thank you.`,
    social: `🔥 Save this. Share this. And take action — because the best time is now.\n\n#ActNow #${topic.replace(/\s+/g, '')}`,
    email: `Take 5 minutes to explore what ${topic} can do for you. The results might surprise you.\n\n→ Get Started Today`,
    tagline: `"${topic}: The decision that defines your future."\n\nAct now. Lead always.`,
  };
  return { intro: pick(intros), body: bodies[type], cta: ctas[type] };
}

function wittyContent(topic, type) {
  const intros = [
    `${topic}: Seriously, Why Didn't Anyone Tell Me Sooner?`,
    `I Tried ${topic} So You Don't Have To (But Honestly, You Should)`,
    `${topic} Walked So We Could Run (And Trip, And Run Again)`,
    `Hot Take: ${topic} Is Actually Kind of Amazing`,
  ];
  const bodies = {
    blog: `Let me paint you a picture. You're sitting there, scrolling through your phone at 11pm, wondering if ${topic} is worth your time. Spoiler: it absolutely is. But also, put the phone down and get some sleep.

Here's the deal with ${topic} — it's one of those things that sounds intimidating until you actually try it, at which point you think "wait, that's it?" Yes. That's it. And that's exactly the magic of it.

The best part? You don't need a PhD, a dedicated office, or a motivational poster to get into ${topic}. You just need curiosity, a bit of patience, and maybe a decent cup of coffee. The rest takes care of itself.`,
    social: `Plot twist: ${topic} isn't complicated. It's just been explained badly. 😅\n\nAllow me to fix that in 3 bullet points.`,
    email: `Okay, real talk — ${topic} just became my new obsession, and I couldn't help but share it with you. (You're welcome in advance.)`,
    tagline: `${topic}: Because "winging it" only gets you so far.`,
  };
  const ctas = {
    blog: `So there you have it. ${topic} — demystified, simplified, and ready for you to try. Go forth and conquer. Or at least make a really solid start. 🚀`,
    social: `Tag someone who needs to see this. (You know who they are.) 😄\n\n#RealTalk #${topic.replace(/\s+/g, '')}`,
    email: `Give it a read. Give it a try. And if you hate it, you can blame me. (You won't hate it.)\n\n→ Check It Out`,
    tagline: `"${topic}: We made it fun. You're welcome."\n\nSee you on the other side. 🎉`,
  };
  return { intro: pick(intros), body: bodies[type], cta: ctas[type] };
}

// ── Helpers ────────────────────────────────────────────────
function generateHashtags(topic) {
  const words = topic.split(' ').filter(w => w.length > 2);
  const base  = words.map(w => `#${capitalize(w)}`).join(' ');
  const extras = ['#AI', '#ContentCreation', '#Growth', '#Innovation', '#Trending'];
  const picked = extras.sort(() => Math.random() - 0.5).slice(0, 3);
  return [base, ...picked].join(' ');
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function capitalize(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

function typeLabel(type) {
  return { blog: 'Blog Post', social: 'Social Media', email: 'Email', tagline: 'Tagline' }[type];
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
