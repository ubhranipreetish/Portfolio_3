export const userData = {
    // ─── Identity ───────────────────────────────────────────────
    name: "Preetish Ubhrani",
    firstName: "Preetish",
    role: "AI/ML Developer",
    secondaryRole: "Full-Stack Developer",
    roles: ["AI/ML Developer", "Independent AI Researcher"],
    location: "Delhi, India",
    avatar: "/images/avatar_2.png",
    resume: "/resume.pdf?v=5df09fe7184d",
    email: "ubhranipreetish@gmail.com",
    phone: "+91 9981429495",

    headline: {
        line1: "I build",
        emphasis: "intelligent systems",
        line2: "end to end.",
    },
    intro:
        "I study how AI agents make reliable decisions with incomplete evidence and build full-stack applications that put those ideas to work.",

    nav: [
        { name: "Process", href: "#process" },
        { name: "Research", href: "#research" },
        { name: "Work", href: "#work" },
        { name: "Experience", href: "#experience" },
        { name: "About", href: "#about" },
        { name: "Contact", href: "#contact" },
    ],

    // ─── Scrollytelling pipeline ────────────────────────────────
    pipeline: {
        label: "The Process",
        intro: "How raw data becomes a shipped product",
        steps: [
            {
                k: "01",
                name: "Data",
                line: "Everything starts as noise.",
                body: "Three million flight records. Eighteen seasons of ball-by-ball cricket. Raw CSVs cleaned with contextual imputation, defended with hypothesis tests, trimmed with statistical justification — chaos turned into something a model can trust.",
                tools: "Pandas · SciPy · ETL · Winsorization",
            },
            {
                k: "02",
                name: "Models",
                line: "Then the noise learns a shape.",
                body: "Regression, classification, Monte Carlo. Scikit-learn pipelines tuned with GridSearchCV, OLS models explaining 93.4% of variance, simulation engines running 500 futures in 120 milliseconds.",
                tools: "scikit-learn · Statsmodels · NumPy · Monte Carlo",
            },
            {
                k: "03",
                name: "Agents",
                line: "Then the shape starts to reason.",
                body: "Stateful LangGraph workflows that retrieve regulation, cite their sources, doubt their own answers and reflect until confident. Every citation verified against retrieved context — grounded, not hallucinated.",
                tools: "LangGraph · RAG · FAISS · Llama 3",
            },
            {
                k: "04",
                name: "Products",
                line: "Then it ships.",
                body: "FastAPI backends, Next.js frontends, multi-tenant auth, 60fps render loops. Deployed on Vercel and Render, used by real people, built to survive malformed input and peak-hour load.",
                tools: "Next.js · FastAPI · MongoDB · Vercel",
            },
        ],
    },

    marquee: [
        "Agentic AI",
        "RAG Pipelines",
        "Monte Carlo Simulation",
        "Statistical Modeling",
        "System Design",
        "Full-Stack Engineering",
        "Data Storytelling",
        "WCAG 2.1 AA",
    ],

    // ─── About ──────────────────────────────────────────────────
    about: {
        lede: "I study when AI agents can act on the evidence they have.",
        story: [
            "My research focuses on trustworthy autonomous agents, large language models and efficient inference. In SelectiveAgent, I used controlled experiments to examine when a tool-using agent should act, ask a question or abstain.",
            "I also build the systems that put machine learning to work, from model evaluation and backend APIs to accessible interfaces. I’m interested in making reliable and efficient AI systems usable in real applications.",
        ],
        facts: [
            { label: "Based in", value: "Delhi, India" },
            { label: "Education", value: "B.Tech in Computer Science and AI" },
            { label: "University", value: "Newton School of Technology, Rishihood University" },
            { label: "Graduation", value: "2028 (expected)" },
            { label: "CGPA", value: "9.135/10" },
        ],
        stats: [
            { value: "6", suffix: "", label: "flagship systems shipped" },
            { value: "3", suffix: "M+", label: "records processed & modeled" },
            { value: "0.93", suffix: "", label: "best ROC-AUC / R² achieved" },
            { value: "6", suffix: "-seat", label: "realtime poker, server-authoritative" },
        ],
    },

    // ─── Experience ─────────────────────────────────────────────
    experience: [
        {
            company: "EnableUser",
            role: "Full Stack Developer Intern",
            period: "Dec 2025 — Feb 2026",

            current: false,
            summary:
                "Implemented source-level WCAG 2.1 AA accessibility across trading platforms.",
            points: [
                "Built accessible components using semantic HTML, ARIA patterns and keyboard focus management.",
                "Reproduced and fixed defects with NVDA, JAWS, VoiceOver and keyboard-only navigation.",
            ],
            stack: ["React", "ARIA APG", "WCAG 2.1 AA", "NVDA / JAWS / VoiceOver", "DevTools a11y tree"],
        },
        {
            company: "Hotel Red Diamond",
            role: "Full Stack Developer",
            period: "Jun 2025 — Aug 2025",
            location: "Part-time",
            current: false,
            summary:
                "Built and deployed a full-stack restaurant POS system used during live service.",
            points: [
                "Built a full-stack restaurant POS improving how orders move between waiters and the kitchen.",
                "Integrated a KOT (Kitchen Order Ticket) workflow so chefs receive and process orders from a centralized system.",
                "Reduced serving time through real-time order updates coordinating floor and kitchen staff.",
                "Cut manual mistakes and order confusion, smoothing operations during peak hours.",
            ],
            stack: ["React", "Node.js", "Express", "MongoDB", "Real-time updates"],
        },
    ],

    // ─── Flagship work ──────────────────────────────────────────
    work: [
        {
            id: "meal-memory",
            screenshot: "/images/projects/meal-memory.png",
            index: "01",
            title: "MealMemory",
            category: "Full-Stack · Multimodal AI",
            year: "2026",
            tagline: "A food diary that remembers how you eat at home.",
            description:
                "Type “two aloo parathas and a bowl of dahi,” describe lunch aloud in Hindi, English or Hinglish, or upload a photo. MealMemory estimates portions and nutrients for each dish and lets you edit them before logging. You can also enter dishes by hand.",
            highlights: [
                "Saved portions, favourites and aliases make familiar meals quick to log. Direct text matches skip Gemini, while pgvector finds similar saved dishes after parsing.",
                "Each logged dish keeps its own nutrition snapshot, so changing a recipe preserves past totals. The journal groups dishes by meal slot and supports logging yesterday’s dinner after midnight.",
                "The dashboard tracks five daily nutrient and calorie targets, seven-day calorie and protein trends, meal categories and top protein sources.",
            ],
            metrics: ["3 input languages", "5 daily targets", "7-day trends"],
            stack: ["Next.js App Router", "Server Actions", "React", "TypeScript", "Tailwind CSS", "Supabase Auth & Storage", "PostgreSQL", "pgvector", "Drizzle ORM", "Zod", "Google Gemini", "Vitest", "Vercel"],
            repo: "https://github.com/ubhranipreetish/Meal_Memory",
            live: "https://meal-memory.vercel.app/",
        },
        {
            id: "counterplay",
            screenshot: "/images/projects/counterplay-key.png",
            index: "02",
            title: "Counterplay",
            category: "ML · Simulation Systems",
            year: "2026",
            motif: "montecarlo",
            tagline: "A Monte Carlo engine that rewrites cricket history.",
            description:
                "An interactive counterfactual sandbox over 18 seasons of IPL ball-by-ball data. Scrub to any delivery, override the outcome — a wicket becomes a six — and watch 500 parallel simulations recompute the match's win probability in real time.",
            highlights: [
                "Probability engine blending career, venue, matchup and recent-form profiles with Laplace-smoothed priors",
                "500 Monte Carlo paths per request in under 120ms via vectorized NumPy",
                "Momentum and pressure modeling — tanh aggression curves, collapse risk, batsman confidence decay",
            ],
            metrics: ["500 sims / run", "<120ms response", "18 seasons of data"],
            stack: ["Next.js", "React", "FastAPI", "Python", "NumPy", "Pandas"],
            demoNote: "Free-tier backend — first load can take ~30s while it wakes.",
            repo: "https://github.com/ubhranipreetish/CounterPlay",
            live: "https://counterplay-simulations.vercel.app",
        },
        {
            id: "credit-risk",
            screenshot: "/images/projects/credit-risk-key.png",
            index: "03",
            title: "Credit Risk Analyzer",
            category: "Generative AI · Agentic Systems",
            year: "2026",
            motif: "agentgraph",
            tagline: "An AI agent that lends like a compliance officer.",
            description:
                "A stateful LangGraph agent that fuses scikit-learn risk scoring with RAG over RBI policy documents — producing cited, self-reflected, audit-ready lending decisions instead of black-box scores.",
            highlights: [
                "Conditional graph routing — borderline borrowers trigger a deep-analysis path with wider retrieval",
                "Hallucination containment: every LLM citation is verified against retrieved FAISS chunks before output",
                "Self-reflection loop re-evaluates any decision scoring below 70% multi-signal confidence",
            ],
            metrics: ["0.91 ROC-AUC", "92.7% accuracy", "<5ms vector search"],
            stack: ["Python", "LangGraph", "FastAPI", "FAISS", "scikit-learn", "Llama 3 · Groq"],
            demoNote: "Hosted on Streamlit free tier — may need a \"wake up\" click on arrival.",
            repo: "https://github.com/ubhranipreetish/Credit_Risk_Analysis",
            live: "https://credit-risk-analyzer-456.streamlit.app/",
        },
        {
            id: "all-or-nothing",
            screenshot: "/images/projects/all-or-nothing-key.png",
            index: "04",
            title: "All Or Nothing",
            category: "System Design · Realtime Multiplayer",
            year: "2026",
            motif: "holdem",
            tagline: "A play-money casino built like a bank.",
            description:
                "A five-game casino platform with realtime multiplayer Texas Hold'em, built on a layered Express/TypeScript backend — every rupee server-authoritative, written to an immutable ledger with running balances, and pushed live to clients over WebSockets.",
            highlights: [
                "Framework-free poker state machine — side pots, min-raise reopening, split-pot remainders — fuzz-tested for exact chip conservation",
                "Manual DI composition root wiring Strategy, Factory, Observer and Repository patterns across a strict layered backend",
                "Typed domain-event bus decoupling money mutations from Socket.IO pushes, verified by a 19-check behavior-parity smoke suite",
            ],
            metrics: ["5 games", "6-seat live poker", "19-check parity suite"],
            stack: ["TypeScript", "Express 5", "Next.js", "MongoDB", "Socket.IO", "Mongoose"],
            repo: "https://github.com/ubhranipreetish/All-Or-Nothing",
            live: "https://all-or-nothing-plum.vercel.app",
        },
        {
            id: "dinex",
            screenshot: "/images/projects/dinex-key.png",
            index: "05",
            title: "DineX",
            category: "Full-Stack · Multi-Tenant Platform",
            year: "2026",
            motif: "floorgrid",
            tagline: "One database from doorstep to dessert.",
            description:
                "A B2B/B2C dining platform connecting customer reservations to a live POS floor console. Diners discover and book tables; waitstaff run a color-coded floor grid; owners watch revenue analytics — all on one synchronized data model.",
            highlights: [
                "Multi-tenant JWT middleware scoping every staff action to its parent restaurant",
                "Atomic MongoDB positional updates keep table occupancy and order state in lockstep",
                "31 REST endpoints across customer, owner and floor-staff access tiers",
            ],
            metrics: ["3 user roles", "31 API endpoints", "live floor state"],
            stack: ["Next.js", "Node.js", "Express", "MongoDB", "Mongoose", "Recharts"],
            repo: "https://github.com/ubhranipreetish/DineX",
            live: "https://dine-x-mu.vercel.app/",
        },
        {
            id: "flight-delay",
            screenshot: "/images/projects/flight-delay-key.png",
            index: "06",
            title: "Flight Delay Analysis",
            category: "Data Engineering · Analytics",
            year: "2026",
            motif: "flightroutes",
            tagline: "Three million flights. One verdict: blame the gate.",
            description:
                "An end-to-end ETL, hypothesis-testing and BI pipeline over five years of US domestic flight records — proving that 73.6% of delay minutes are operationally controllable, while weather accounts for just 5.2%.",
            highlights: [
                "OLS regression explaining 93.4% of arrival-delay variance from operational inputs",
                "t-tests and ANOVA validating seasonal spikes and a 13.9-minute carrier performance gap",
                "Winsorization defense isolating black-swan outliers from day-to-day operations",
            ],
            metrics: ["3M records", "R² = 0.934", "73.6% controllable"],
            stack: ["Python", "Pandas", "SciPy", "Statsmodels", "Tableau", "Seaborn"],
            repo: "https://github.com/ubhranipreetish/SectionB_G-18_Flight_Delay_Analysis",
            live: "https://public.tableau.com/app/profile/preetish.ubhrani/viz/Flight_Delay_Analysis_Final_Dashboard/HomePage",
        },
    ],

    // ─── Archive (currently unused — Archive section removed from the page;
    //     data kept so it can be restored later) ──────────────────
    archive: [
        {
            title: "Travel Canvas",
            year: "2025",
            category: "Frontend · Design Tool",
            description: "Full-featured canvas editor — text, images, backgrounds, PNG/PDF export.",
            stack: ["React", "JavaScript", "Tailwind CSS"],
            repo: "https://github.com/ubhranipreetish/Travel-Canvas",
            live: "https://travelcanvas.netlify.app/",
        },
        {
            title: "Heaven Hunt",
            year: "2025",
            category: "Frontend · Real Estate",
            description: "Property discovery platform with search, filters and Firebase-backed listings.",
            stack: ["Next.js", "Firebase", "CSS"],
            repo: "https://github.com/ubhranipreetish/Heaven-Hunt",
            live: "https://heaven-hunt-ivory.vercel.app/",
        },
        {
            title: "Satta Bazaar",
            year: "2025",
            category: "Frontend · Gaming",
            description: "Multi-game betting platform with a unified wallet and randomized game logic.",
            stack: ["React", "JavaScript", "CSS"],
            repo: "https://github.com/ubhranipreetish/Satta-Bazaar",
            live: "https://sattabazaar.netlify.app/",
        },
        {
            title: "MS Excel Clone",
            year: "2025",
            category: "Frontend · Systems",
            description: "Spreadsheet engine in vanilla JavaScript — formulas, cell dependencies, formatting.",
            stack: ["JavaScript", "HTML", "CSS"],
            repo: "https://github.com/ubhranipreetish/MS-Excel-Clone",
            live: "https://ms-excel-clone-eta.vercel.app",
        },
        {
            title: "Netflix EDA",
            year: "2026",
            category: "Data · Visualization",
            description: "Exploratory analysis of the Netflix catalog, published as a Tableau dashboard.",
            stack: ["Python", "Pandas", "Tableau"],
            repo: "https://github.com/ubhranipreetish/Netflix-EDA",
            live: "https://public.tableau.com/app/profile/preetish.ubhrani/viz/NetflixProject-TableauDashboard_17779080486510/Netflix",
        },
        {
            title: "FIFA World Cup EDA",
            year: "2026",
            category: "Data · Visualization",
            description: "Statistical breakdown of World Cup results 1930–2014 with interactive dashboards.",
            stack: ["Python", "Pandas", "Tableau"],
            repo: "https://github.com/ubhranipreetish/Fifa-World-Cup-EDA",
            live: "https://public.tableau.com/views/FIFAWorldCupResults1930-2014_17779078028910/Dashboard",
        },
        {
            title: "Movie App",
            year: "2025",
            category: "Frontend · API Integration",
            description: "Movie browser with live API data and persistent favourites.",
            stack: ["React", "JavaScript", "REST APIs"],
            repo: "https://github.com/ubhranipreetish/Movie-App",
            live: "https://movie-app-delta-virid-46.vercel.app",
        },
        {
            title: "Iron Rampage",
            year: "2026",
            category: "Frontend · Game",
            description: "Browser action game built in TypeScript, deployed on Vercel.",
            stack: ["TypeScript", "Next.js", "Canvas"],
            repo: "https://github.com/ubhranipreetish/Iron-Rampage",
            live: "https://iron-rampage.vercel.app",
        },
        {
            title: "Zombie Survival Shooter",
            year: "2026",
            category: "Game · Performance",
            description: "Wave-based roguelike on a hand-rolled Canvas engine — 1,000+ entities at a locked 60fps, zero game libraries.",
            stack: ["TypeScript", "Next.js", "HTML5 Canvas"],
            repo: "https://github.com/ubhranipreetish/Zombie-Survival-Shooter",
            live: "https://zombie-survival-shooter.vercel.app",
        },
        {
            title: "ElectroDeals",
            year: "2026",
            category: "Frontend · E-commerce",
            description: "Electronics deals storefront built in JavaScript.",
            stack: ["JavaScript", "React"],
            repo: "https://github.com/ubhranipreetish/ElectroDeals",
            live: null,
        },
        {
            title: "TaxSafar",
            year: "2026",
            category: "Frontend · Client Work",
            description: "Tax services web platform built as a client assignment.",
            stack: ["JavaScript", "Next.js"],
            repo: "https://github.com/ubhranipreetish/TaxSafar-Assignment",
            live: "https://tax-safar-assignment-azure.vercel.app",
        },
    ],

    // ─── Capabilities — rendered as the 4-channel Signal Analyzer ───
    capabilities: [
        {
            index: "A",
            short: "Agents",
            title: "AI, Machine Learning & Agents",
            wave: "agents",
            trace: "REASONING TRACE",
            description:
                "I evaluate how language-model agents make decisions and build retrieval workflows that check generated citations against source material.",
            tools: ["Qwen3-4B", "PyTorch", "TensorFlow", "Keras", "Hugging Face", "LangChain", "LangGraph", "RAG", "OpenCV"],
            proof: "SelectiveAgent · Credit Risk Analyzer",
        },
        {
            index: "B",
            short: "ML & Data",
            title: "Statistical Computing",
            wave: "ml",
            trace: "NOISE → SIGNAL",
            description:
                "From raw CSVs to defensible conclusions — preprocessing pipelines, hypothesis testing, regression modeling, Monte Carlo methods and honest evaluation.",
            tools: ["Python", "scikit-learn", "NumPy", "Pandas", "SciPy", "Statsmodels", "Tableau", "Matplotlib", "seaborn"],
            proof: "Counterplay · Flight Delay Analysis",
        },
        {
            index: "C",
            short: "Full-Stack",
            title: "Web & Backend Development",
            wave: "stack",
            trace: "CLOCK / DATA BUS",
            description:
                "Production web apps with real auth, real databases and real deployments. Multi-tenant APIs, role-based access and interfaces that hold up under load.",
            tools: ["JavaScript", "TypeScript", "SQL", "HTML", "CSS", "React", "Next.js", "Node.js", "Express", "FastAPI", "Prisma ORM"],
            proof: "MealMemory · All Or Nothing",
        },
        {
            index: "D",
            short: "Systems",
            title: "Developer Tools & Accessibility",
            wave: "systems",
            trace: "UPTIME PULSE",
            description:
                "Layered architectures, design patterns, event-driven decoupling and performance budgets — plus WCAG 2.1 AA engineering practiced professionally.",
            tools: ["System Design", "OOD / SOLID", "State Machines", "WCAG 2.1 AA", "ARIA APG", "Git", "GitHub", "AWS", "Postman", "LaTeX"],
            proof: "All Or Nothing · EnableUser",
        },
    ],

    // ─── Contact ────────────────────────────────────────────────
    contact: {
        heading: "Let's build something that thinks.",
        sub: "Open to AI/ML and full-stack roles, internships and freelance work. If you've read this far, we should talk.",
        socials: [
            { name: "GitHub", url: "https://github.com/ubhranipreetish", handle: "ubhranipreetish" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/preetish-ubhrani/", handle: "preetish-ubhrani" },
        ],
    },
};
