/* ============================================================
   EASY SETTINGS: the only file you need to edit.
   After saving changes here, raise ?v= by 1 in index.html
   (there is a note there) so visitors get the new version.
   ============================================================ */

/* ------------------------------------------------------------
   1. WHICH ROLE SHOULD THE PORTFOLIO SHOW?
   Change the word between the quotes, save, and refresh:
     'ai'         AI Engineer          (blue)
     'ba'         Business Analyst     (green)
     'freelance'  Clients / freelance  (orange)
     'fullstack'  Full Stack Developer (violet)
   ------------------------------------------------------------ */
const FOCUS = 'ai';


/* ------------------------------------------------------------
   2. ROLE PROFILES (what each role changes)
   color     blue, green, orange or violet
   banner    the green "Open to..." badge at the top
   lead      first words in the pill under your name
   roles     words typed after "lead", one after another
   intro     the sentence under the pill (<strong> = bold)
   button    the main black button: text and where it goes
   stats     the 4 numbers, in order: proposal, calls, savings, forecast
   projects  project cards in order (first one is the wide card):
             finance, draftora, feedback, parking
   toolkit   skill cards in order: llm, ml, web, stores, cloud,
             tools, ba, analytics, product
   hire      "Work With Me" cards in order: jobs, freelance, business
   resumes   resume ids to show (from the RESUMES list below);
             [] hides all resumes and the Resume buttons
   form      default choice in the contact form: job, freelance,
             business or other

   Anything left out of a list is hidden.
   ------------------------------------------------------------ */
const PROFILES = {
  ai: {
    title:    'Kshitij Mathur | AI Engineer',
    color:    'blue',
    banner:   'Open to <b>AI Engineer</b> and <b>GenAI</b> roles',
    lead:     'I build',
    roles:    ['AI agents', 'RAG chatbots', 'AI voice agents', 'machine learning models', 'forecasting models'],
    intro:    'AI Engineer turning hours of manual work into <strong>minutes</strong> with <strong>LLM-powered products</strong>, agentic workflows and RAG pipelines.',
    button:   { text: "Let's work together →", link: '#hire' },
    stats:    ['proposal', 'calls', 'forecast', 'savings'],
    projects: ['finance', 'draftora', 'feedback', 'parking'],
    toolkit:  ['llm', 'ml', 'web', 'stores', 'cloud', 'tools'],
    hire:     ['jobs', 'freelance', 'business'],
    resumes:  ['ai-engineer', 'ai-business-analyst', 'genai-engineer', 'computer-vision'],
    form:     'job',
  },

  ba: {
    title:    'Kshitij Mathur | Business Analyst',
    color:    'green',
    banner:   'Open to <b>Business Analyst</b> and <b>Product</b> roles',
    lead:     'I deliver',
    roles:    ['data dashboards', 'clear requirements', 'process improvements', 'workflow automations', 'forecasts'],
    intro:    'Business Analyst who finds where work slows down and fixes it with <strong>data</strong>, <strong>automation</strong> and clear requirements.',
    button:   { text: "Let's work together →", link: '#hire' },
    stats:    ['savings', 'proposal', 'calls', 'forecast'],
    projects: ['draftora', 'feedback', 'finance', 'parking'],
    toolkit:  ['ba', 'analytics', 'product'],
    hire:     ['jobs', 'business', 'freelance'],
    resumes:  ['business-analyst-product', 'ai-business-analyst'],
    form:     'job',
  },

  freelance: {
    title:    'Kshitij Mathur | AI Automation for Businesses',
    color:    'orange',
    banner:   'Taking on <b>freelance</b> and <b>business automation</b> projects',
    lead:     'I build',
    roles:    ['WhatsApp automations', 'AI voice agents', 'chatbots for your documents', 'automated reports', 'AI agents'],
    intro:    'I help businesses save <strong>hours every day</strong> with AI chatbots, voice agents and automations that handle repetitive work.',
    button:   { text: 'Start a project →', link: '#contact' },
    stats:    ['savings', 'calls', 'proposal', 'forecast'],
    projects: ['draftora', 'finance', 'feedback', 'parking'],
    toolkit:  ['llm', 'tools', 'web'],
    hire:     ['business', 'freelance'],
    resumes:  [],
    form:     'freelance',
  },

  fullstack: {
    title:    'Kshitij Mathur | Full Stack AI Developer',
    color:    'violet',
    banner:   'Open to <b>Full Stack AI</b> roles and <b>AI web app</b> projects',
    lead:     'I build',
    roles:    ['AI powered web apps', 'chat assistants inside web apps', 'smart search over your documents', 'Next.js and React frontends', 'FastAPI backends with LLMs', 'live streaming AI answers'],
    intro:    'Full Stack Developer who builds <strong>AI powered web apps</strong> end to end: <strong>Next.js</strong> frontends, <strong>FastAPI</strong> backends and databases, plus LLM features like chat, smart search and document generation.',
    button:   { text: "Let's work together →", link: '#hire' },
    stats:    ['proposal', 'savings', 'calls', 'forecast'],
    projects: ['draftora', 'finance', 'parking', 'feedback'],
    toolkit:  ['web', 'llm', 'stores', 'cloud', 'tools', 'ml'],
    hire:     ['jobs', 'freelance', 'business'],
    resumes:  ['ai-engineer'],
    form:     'job',
  },
};


/* ------------------------------------------------------------
   3. RESUMES
   - To HIDE a resume everywhere: put // at the start of its line.
   - To SHOW it again: remove the //.
   - The role profile above also chooses which ones show.
   - Keep the PDF in the "resumes" folder before showing its line.
   ------------------------------------------------------------ */
const RESUMES = [
  { id: 'ai-engineer',              icon: '🤖', color: 'var(--blue)',   title: 'AI Engineer',                    note: 'Builds AI agents, RAG chatbots and machine learning models that save hours of work',    file: 'resumes/kshitij-mathur-ai-engineer.pdf' },
  // { id: 'ai-business-analyst',      icon: '🧩', color: 'var(--violet)', title: 'AI Engineer + Business Analyst', note: 'Turns business problems into working AI products, from requirements to launch',          file: 'resumes/kshitij-mathur-ai-business-analyst.pdf' },
  // { id: 'business-analyst-product', icon: '📊', color: 'var(--mint)',   title: 'Business Analyst · Product',     note: 'Finds where work slows down and fixes it with data, automation and clear requirements', file: 'resumes/kshitij-mathur-business-analyst-product.pdf' },
  // { id: 'genai-engineer',        icon: '⚡', color: 'var(--peach)',  title: 'GenAI Engineer',                 note: 'Builds production Generative AI apps, agents and RAG systems on AWS',                   file: 'resumes/kshitij-mathur-genai-engineer.pdf' },
  // { id: 'computer-vision',       icon: '👁️', color: 'var(--blue)',   title: 'Computer Vision Engineer',       note: 'Turns scanned documents and images into clean, usable data with OCR and vision models', file: 'resumes/kshitij-mathur-computer-vision.pdf' },
];


/* ------------------------------------------------------------
   4. PROJECT PROOF
   Paste links between the quotes. An empty '' shows nothing.
   image: a real screenshot, for example 'images/feedback.png'.
   It replaces the drawing.
   ------------------------------------------------------------ */
const PROJECTS = {
  feedback: { code: '', demo: '', image: '' },
  parking:  { code: '', demo: '', image: '' },
  cinema:   { code: '', demo: '' },
};
