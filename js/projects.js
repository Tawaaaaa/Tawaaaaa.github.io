/*
  Your projects. This is the only file you need to edit to add one.

  1. Copy the TEMPLATE at the bottom of this file.
  2. Paste it inside the list below, above the projects you want it to come before.
  3. Fill it in, then delete the line that says  draft: true

  The homepage tile, the skills table and the project count all update themselves.
  Every field marked "optional" can be deleted.
*/

const PROJECTS = [
  {
    id: 'flight-sniper',
    title: 'Flight Sniper',
    status: 'In progress',
    art: 'plane',
    problem: 'Fares from London to Singapore change daily, and checking them by hand is slow.',
    tools: ['Python', 'SerpApi', 'Gemini', 'GitHub Actions', 'Discord'],
    outcome: 'A daily run that compares dates and trip lengths, then sends a written briefing to Discord.',
    learned: 'Automation has to expect failure: 503 errors, rate limits and incomplete data.',
    skills: ['Python', 'API integration', 'Automation', 'Git and GitHub'],
    links: [],
    caseStudy: {
      summary: 'A daily pipeline that compares flights from London to Singapore and sends me a briefing on Discord.',
      facts: [
        ['Role', 'Solo project'],
        ['Tools', 'Python, SerpApi, Gemini, Discord'],
        ['Runs on', 'GitHub Actions, once a day'],
        ['Status', 'In progress']
      ],
      problem: 'Fares from London to Singapore change daily. Comparing every date, trip length and layover by hand is slow and easy to get wrong.',
      approach: 'Let a scheduled job collect and clean the data, give a language model strict rules for judging it, and send the answer somewhere I already am.',
      stepsTitle: 'How a daily run works',
      steps: [
        ['Pick the dates', 'One or two departure dates, chosen by weekday, so each week samples dates across April and May.'],
        ['Search and clean', 'Checks 10 and 14 day trips on SerpApi, removes airlines I have ruled out and keeps the three cheapest.'],
        ['Analyse', 'Gemini compares the options as J.A.R.V.I.S., following fixed rules on price and layout.'],
        ['Send', 'A Discord webhook delivers the briefing, trimmed to fit the message limit.'],
        ['Follow up', 'On my own machine only, a chat opens so I can ask questions about the results.']
      ],
      detailsTitle: 'Making it dependable',
      details: [
        ['Rate limits', 'Scanning every date daily would use up the free quota. Rotating one or two departure dates per weekday spreads the checks across the week, and only the first ten results of each search are processed.'],
        ['Busy services', 'When Gemini answers with a 503 error, the request waits and tries again, up to three times. A second flight data source, for days when the first one fails, is still being built.'],
        ['Incomplete data', 'Prices, durations and layovers can be missing. Each field is read with a safe default, so one incomplete result does not end the run.'],
        ['Local and headless runs', 'The follow-up chat needs someone at the keyboard, so it is skipped whenever the script detects it is running in GitHub Actions.'],
        ['Message length', 'Discord rejects messages over 2,000 characters. The prompt asks for under 1,900, and the code trims anything longer.']
      ],
      picture: {
        title: 'The J.A.R.V.I.S. briefing',
        text: 'The prompt sets a dry British persona, but the judgement is not left to the model. Price bands and layout are fixed, so every briefing can be compared with the last.',
        src: 'images/flight-sniper-briefing.png',
        alt: 'Discord briefing rated Optimal Trajectory, under 800 pounds. For two departure dates it lists the cheapest flight at 519 pounds, taking 20.9 hours, and notes a direct British Airways flight at 598 pounds.',
        caption: 'Part of a real briefing from 23 December 2026.'
      },
      bands: [
        ['Under £800', 'Optimal trajectory'],
        ['£800 to £1,000', 'Acceptable'],
        ['Over £1,000', 'Sub-optimal']
      ],
      learned: 'Automation has to expect failure. Handling 503 errors, checking JSON before using it and separating local scripts from headless runs made the difference between a script and something I can leave running.',
      next: 'Finish the backup data source, then share the code. Until then, I am happy to walk through it in an interview.'
    }
  },

  {
    id: 'wardlink',
    title: 'WardLink',
    status: 'Research stage',
    art: 'hospital',
    problem: 'When a ward runs out of urgent equipment or medication, nurses have to track it down at other hospitals, and patient care waits.',
    plan: 'My final year project: a website where hospitals can see each other\'s stock and share supplies. I am researching it now, and design and code come next.',
    skills: [],
    links: [],
    caseStudy: {
      summary: 'My final year project: a website that will let hospitals share urgent equipment and medication, so patients wait less.',
      facts: [
        ['Role', 'Solo project'],
        ['Module', 'Final Year Project, Kingston University London'],
        ['Status', 'Research and write-up']
      ],
      problem: 'Wards run out of things they need urgently. Sourcing them from other healthcare facilities is difficult, takes nurses away from the ward and delays patient care.',
      approach: 'Understand why it happens first, then design with the people it affects, and only then build. Legal, safety and ethical limits are part of the requirements from the start.',
      stepsTitle: 'Five stages, from research to testing',
      steps: [
        ['Investigate', 'Review research, NHS supply chain reports and how hospitals already help each other, to find out why wards run out and what it costs them.'],
        ['Compare', 'Study hospital dispensing systems, procurement portals, restaurant stock balancing and commercial logistics tools for strengths and gaps.'],
        ['Design', 'Gather requirements from clinical and administrative staff, then turn them into a system architecture and a user-centred design.'],
        ['Build', 'Make a working proof of concept with stock visible across hospitals and requests sent directly between them.'],
        ['Evaluate', 'Test how usable and reliable it is, and whether it could cut the time spent sourcing supplies compared with doing it by hand.']
      ],
      next: 'I am on the research and write-up now, and have not started the code. I will add the design, the prototype and the test results as each stage is finished.'
    }
  },

  {
    id: 'gamehub',
    title: 'GameHub storefront',
    art: 'controller',
    problem: 'A four-person student team had to design a game store and stay on schedule.',
    tools: ['Figma'],
    outcome: 'A clickable prototype covering browsing, sign-in and the basket.',
    hardest: 'Keeping the header, basket and sign-in state consistent from one screen to the next.',
    learned: 'Share the load early. When a teammate was away for a couple of weeks, I took on part of their work and split the rest between people who were ahead.',
    skills: ['Figma', 'Team leadership'],
    links: [
      ['Open the prototype in Figma', 'https://www.figma.com/proto/mwnxfXwqW50i4mEATUT3DB/Final-Project-0.1?node-id=30-347&scaling=contain&page-id=0%3A1&starting-point-node-id=24%3A18']
    ]
  },

  {
    id: 'food-app',
    title: 'Food App',
    status: 'In progress',
    art: 'plate',
    problem: 'Deciding what to eat takes longer than it should.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    outcome: 'It suggests meals and snacks, can pick one for you, and works offline after the first visit. Search, dietary filters and bookmarks come next.',
    learned: 'Fixing small HTML nesting problems early saves a lot of layout rework later.',
    skills: ['JavaScript', 'HTML and CSS', 'Git and GitHub'],
    links: [],
    images: [
      ['images/food-app-home.png', 'Home screen asking What are we eating today, with buttons for home, outside and surprise me'],
      ['images/food-app-breakfast.png', 'Breakfast suggestions with calories, and a Pick for me button'],
      ['images/food-app-snacks.png', 'Snack suggestions with calories, including apple, banana and popcorn']
    ]
  }
];

/* Small mentions under the main projects. */
const EARLIER = [
  {
    title: 'Earlier: a 2D fighting game',
    text: 'Built at college with JavaScript and HTML Canvas. It is no longer online.',
    column: 'Fighting Game',
    skills: ['JavaScript', 'HTML and CSS']
  }
];

/* Skills used somewhere other than a project. */
const OTHER_SKILLS = [
  { column: 'Degree', skills: ['Java', 'SQL'] }
];

/* The order of rows in the skills table. A skill missing from here goes last. */
const SKILL_ORDER = ['Python', 'Java', 'SQL', 'JavaScript', 'HTML and CSS', 'API integration', 'Automation', 'Figma', 'Team leadership', 'Git and GitHub'];

/*
  TEMPLATE: copy from the { to the }, and paste it into PROJECTS above.

  {
    id: 'my-project',                 // lowercase words joined with hyphens, and different for every project
    title: 'My project',
    draft: true,                      // hides it from the site. Delete this line when it is ready
    status: 'In progress',            // optional
    art: 'tower',                     // plane, hospital, controller, plate, tower, chart, chat or database
    problem: 'One sentence on what was wrong or missing.',
    tools: ['Python', 'SQL'],         // optional
    outcome: 'One sentence on what it does now.',
    plan: 'One sentence.',            // optional: use this instead of outcome if it isn't built yet
    hardest: 'One sentence.',         // optional
    learned: 'One sentence.',         // optional
    skills: ['Python', 'SQL'],        // these fill in the skills table
    links: [
      ['Code on GitHub', 'https://github.com/Tawaaaaa/my-project']
    ],
    images: [                         // optional, up to three, all the same shape
      ['images/my-project.png', 'What the picture shows']
    ],
    caseStudy: {                      // optional: adds a full page. Every part inside is optional too
      summary: 'One or two sentences.',
      facts: [['Role', 'Solo project'], ['Tools', 'Python, SQL']],
      problem: 'A short paragraph.',
      approach: 'A short paragraph.',
      stepsTitle: 'How it works',
      steps: [['First step', 'What happens.'], ['Second step', 'What happens.']],
      detailsTitle: 'Decisions',
      details: [['Decision', 'Why I made it.']],
      picture: { title: 'What it looks like', text: '', src: 'images/my-project.png', alt: 'What the picture shows', caption: '' },
      learned: 'A short paragraph.',
      next: 'What comes next.'
    }
  },
*/
