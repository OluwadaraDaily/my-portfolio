// Each project gets a page at /projects/<slug>.
//   links: { live, repo }. Leave out a key the project doesn't have.
//   media: videos and posts about the project. Put the demo first: the play icon on the
//     home page links to media[0]. The first YouTube entry plays on the project page.
//     { type: 'youtube', id, title } or { type: 'loom' | 'linkedin' | 'blog', url, title }
//   story: { problem, approach, learned: strings (blank lines split paragraphs),
//     tradeoffs: [{ decision, why, cost }] }. The page hides empty sections.
// TODO(owner): fill in story.learned for each project.
export const projects = [
  {
    slug: 'private-knowledge-worker',
    name: 'Private Knowledge Worker',
    year: 2026,
    featured: true,
    tagline: 'Answers questions about your Google Docs, with sources.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'OpenAI', 'React', 'TypeScript'],
    // No live site yet.
    links: {
      repo: 'https://github.com/OluwadaraDaily/knowledge-worker'
    },
    media: [
      {
        type: 'youtube',
        id: 'OsBKwv6SXR0',
        title: 'Demo video'
      }
    ],
    story: {
      problem:
        'Years of notes sit in Google Docs across many folders. Drive search matches words, but it cannot answer a question like “what did we decide about X?” or point to the paragraph that says so.',
      approach:
        'A FastAPI backend connects to Google Drive with read-only OAuth, syncs the Docs in the folders you pick, and splits each Doc into chunks along its headings. Postgres with pgvector stores the chunks and their OpenAI embeddings. A question runs vector search and Postgres full-text search and merges the two rankings. The chat model then answers and cites the chunks it used. Questions about recently changed files go to a metadata search instead.\n\nA React frontend runs syncs, search and chat. Its Evals page compares chunking and retrieval setups on a set of test questions and scores each run by Hit@K and MRR.',
      tradeoffs: [
        {
          decision: 'Merge vector and keyword results with Reciprocal Rank Fusion',
          why: 'Vector search finds paraphrases but misses exact names and terms, which keyword search catches. Fusing by rank avoids tuning two unrelated score scales against each other.',
          cost: 'Every question runs two searches, and the fusion uses only where a chunk ranked, not how strong the match was.'
        },
        {
          decision: 'Ask Google for read-only Drive and Docs scopes',
          why: 'The app cannot change or delete anything in the account it reads.',
          cost: 'It cannot write anything back to Drive, such as notes or links to answers.'
        },
        {
          decision:
            'Save evaluation runs with question ids and ranks, never question or document text',
          why: 'Run results can be shared and compared without leaking private notes.',
          cost: 'To see why a question failed, you look up its id in the private question file.'
        }
      ],
      learned: ''
    }
  },
  {
    slug: 'account-manager',
    name: 'Account Manager',
    year: 2026,
    featured: true,
    tagline: 'Builds income and expense records from the emails in your inbox.',
    image: 'account-manager.png',
    techStack: ['Node.js', 'Typescript', 'React', 'SQLite'],
    links: {
      repo: 'https://github.com/OluwadaraDaily/account-manager'
    },
    media: [
      {
        type: 'youtube',
        id: 'BmVjcJxScLs',
        title: 'Demo video'
      }
    ],
    story: {
      problem:
        'Banks send an email alert for every transaction, but there is no easy way to turn those alerts into a record of income and expenses.',
      approach:
        'The app connects to Gmail with Google OAuth, finds bank alert emails, and parses each one into a transaction. You review the results, group them, and export them as CSV or XLSX. A React frontend talks to an Express backend, and both share TypeScript types for the API.',
      tradeoffs: [
        {
          decision: 'One hand-written parser per bank instead of an AI model',
          why: 'A parser gives the same answer every time, costs nothing per email, and has its own tests.',
          cost: 'Each new bank needs a new parser. Only Access Bank and Union Bank are supported today.'
        },
        {
          decision: 'Store the parsed transactions, never the raw emails',
          why: 'Bank emails hold personal details. Keeping only the fields the app needs limits what a leak could expose, and Google tokens are encrypted with AES-256-GCM.',
          cost: "The original email isn't kept, so fixing a record a parser misread means importing it from Gmail again."
        }
      ],
      learned: ''
    }
  },
  {
    slug: 'sermon-prep',
    name: 'Sermon Prep Tool',
    year: 2026,
    featured: true,
    tagline: 'Helps preachers and teachers prepare sermons faster.',
    image: 'sermon-prep.png',
    techStack: ['React', 'Typescript'],
    links: {
      live: 'https://sermonprep.oluwadaradaily.com/',
      repo: 'https://github.com/OluwadaraDaily/sermon-prep'
    },
    media: [
      {
        type: 'youtube',
        id: 'O7-Ptne99FQ',
        title: 'Demo video'
      }
    ],
    story: {
      problem:
        'Sermon notes are full of Bible references, often abbreviated and written in different ways. Looking up each passage by hand and collecting them in one place is slow.',
      approach:
        'You paste your notes and the app finds every reference, including abbreviated book names, and normalizes it. It shows the passage text, suggests related passages from OpenBible cross-references, and exports the list as a PDF. All of this runs in the browser.',
      tradeoffs: [
        {
          decision: 'Bundle the Bible text with the app instead of calling a Bible API',
          why: 'Notes never leave the browser, the app works offline, and there are no API keys or rate limits.',
          cost: 'The verse data is about 4 MB, and there is only one translation, the public-domain World English Bible.'
        },
        {
          decision: 'Find references with a parser, not AI',
          why: 'A wrong reference changes the Scripture a preacher reads, so the result has to be predictable. A parser also costs nothing to run.',
          cost: 'An unusual way of writing a reference can slip past the parser where an AI model might catch it.'
        }
      ],
      learned: ''
    }
  },
  {
    slug: 'call-me-reminder',
    name: 'Call Me Reminder',
    year: 2026,
    featured: true,
    tagline: 'Reminds you to make the calls you planned.',
    image: 'call-me-reminder.png',
    techStack: ['FastAPI', 'React', 'NextJS', 'SQLite', 'PostgreSQL'],
    links: {
      live: 'https://cmr-fe.oluwadaradaily.com/',
      repo: 'https://github.com/OluwadaraDaily/call-me-reminder'
    },
    media: [
      {
        type: 'loom',
        url: 'https://www.loom.com/share/8d1f2580f4ab46849ac82f9ded1bd6e4',
        title: 'Demo video'
      }
    ],
    story: {
      problem: 'A notification is easy to swipe away. A phone call is harder to ignore.',
      approach:
        'You schedule a reminder with a message and a phone number in a Next.js dashboard. A FastAPI backend checks for due reminders and uses Vapi Voice AI to call you and read the message.',
      tradeoffs: [
        {
          decision: 'Poll the database every 60 seconds instead of scheduling a job per reminder',
          why: "The database is the only source of truth, so reminders survive a restart. Each reminder is claimed with an atomic update, so two workers can't call the same person twice.",
          cost: 'A call can come up to a minute off the set time, and the database is queried every minute even when nothing is due.'
        },
        {
          decision: 'Use Vapi for calls instead of building on a telephony API directly',
          why: 'Vapi handles the voice and the phone call in one API, so the backend only sends the message and the number.',
          cost: 'Every call costs money per minute, and the app depends on one vendor.'
        }
      ],
      learned: ''
    }
  },
  {
    slug: 'my-finance-app',
    name: 'My Finance App',
    year: 2025,
    featured: false,
    tagline: 'Tracks your personal finances.',
    image: 'my-finance-app.png',
    techStack: ['FastAPI', 'React', 'NextJS', 'TailwindCSS'],
    links: {
      live: 'https://my-finance-ui.vercel.app/dashboard',
      repo: 'https://github.com/OluwadaraDaily/my-finance-ui'
    },
    media: [
      {
        type: 'youtube',
        id: 'RLaNpG0Y0-k',
        title: 'Demo video'
      }
    ],
    story: {
      problem:
        'Tracking money usually means switching between a banking app, a spreadsheet and notes. My Finance puts transactions, budgets, recurring bills and savings pots on one dashboard.',
      approach:
        'A Next.js frontend talks to a separate FastAPI backend through one shared Axios client. The backend stores data in MySQL and manages the schema with Alembic migrations.',
      tradeoffs: [
        {
          decision: 'Keep the UI and the API in separate repos and deployments',
          why: 'The API has its own tests and migrations, and another client could use it later.',
          cost: 'Two deployments to keep in step, plus tokens and CORS across two origins.'
        },
        {
          decision: 'Keep the access token in a cookie that JavaScript can read',
          why: 'The Axios client reads it and sends it as a Bearer token to the API on another host.',
          cost: 'A cross-site scripting bug could steal the access token. The longer-lived refresh token is httpOnly to limit the damage.'
        }
      ],
      learned: ''
    }
  }
]

export const mediaUrl = (m) => m && (m.url ?? `https://www.youtube.com/watch?v=${m.id}`)
