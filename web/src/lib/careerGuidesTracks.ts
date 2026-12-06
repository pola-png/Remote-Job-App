import { CareerGuide } from './careerGuidesTypes';

export const CAREER_GUIDES_TRACKS: CareerGuide[] = [
  {
    slug: 'remote-software-engineer-interview-and-portfolio-guide',
    title: 'How to Get Hired as a Remote Software Engineer: Portfolio, Resume & Interview Coaching',
    category: 'Engineering Coaching',
    readTime: '12 min read',
    publishedAt: '2025-03-10',
    updatedAt: '2026-11-22',
    author: {
      name: 'David Chen',
      role: 'Distributed Engineering Advisor at Remote Jobs HQ',
    },
    excerpt:
      'A complete technical coaching playbook for software engineers targeting remote teams: decoding employer requirements, building proof-of-work repositories, framing resume impact, and passing live pairing and system design interviews.',
    keyTakeaways: [
      'Remote engineering teams evaluate written technical clarity (PR descriptions, READMEs, RFCs) almost as heavily as raw coding speed.',
      'Replace toy tutorial clones with two production-grade repositories featuring automated tests, CI workflows, and architecture decision notes.',
      'Prepare for practical pair-programming and debugging sessions rather than relying exclusively on memorized algorithm puzzles.',
      'Quantify latency, reliability, deployment frequency, and user impact in every resume bullet point.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: What Remote Engineering Managers Actually Look For',
        body: [
          'When a distributed engineering team posts requirements such as "3+ years with TypeScript/React or Node.js," "experience with CI/CD," and "strong asynchronous communication skills," they are rarely checking boxes mechanically. Each line reflects a real operational risk of working across time zones.',
          'Why do they ask for CI/CD and automated testing? Because in a remote team without an adjacent desk to tap on, broken builds block teammates in other countries for an entire workday. Demonstrating that you write integration tests, configure GitHub Actions, and document environment setup removes that risk.',
          'If you are a career-switcher or self-taught developer without formal remote titles, you can still prove every qualification through public proof-of-work: clean pull requests on open-source issues, well-architected personal SaaS tools, and clear technical blog posts explaining trade-offs you made.',
        ],
        bullets: [
          '"Strong TypeScript / Python proficiency" -> Prove it with strict type safety, zero `any` shortcuts, clean error boundaries, and unit test coverage in your pinned GitHub repos.',
          '"Production database experience" -> Show schema migrations, indexed queries, and an explanation of how you prevented N+1 queries or handled pagination.',
          '"Async communication & documentation" -> Write pull request templates, Architecture Decision Records (ADRs), and detailed READMEs with one-command local setup.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Before submitting applications to distributed engineering teams, spend one focused week preparing your technical signal so recruiters and engineering managers can verify your competence in under three minutes.',
        ],
        bullets: [
          'Audit your top 2 GitHub repositories: Add a crisp architecture diagram (Mermaid or Excalidraw PNG), live demo link, environment variable template (`.env.example`), and automated test suite (`npm test` or `pytest`).',
          'Record a 2-minute Loom walkthrough: Explain one complex bug you solved or one system architecture decision you made, demonstrating calm verbal clarity and screen-sharing fluency.',
          'Practice collaborative coding environments: Rehearse solving real-world tasks (building a paginated API endpoint, fixing a React race condition, parsing logs) inside CoderPad, CodeSandbox, or VS Code Live Share while narrating your reasoning out loud.',
          'Verify your local studio setup: Test wired ethernet or dual-ISP failover, crisp microphone audio, and clean screen resolution so font sizes are readable during live pairing.',
        ],
        callout: {
          title: 'Portfolio Benchmark: Quality Over Quantity',
          text: 'Two thoroughly documented repositories with real tests, error handling, and deployment pipelines outperform fifteen unfinished hackathon folders. Pin only your strongest two projects on GitHub.',
        },
      },
      {
        heading: '3. Resume & Cover Note Strategy: Before vs. After Examples',
        body: [
          'Most engineering resumes fail ATS and hiring-manager screening because they list technologies instead of engineering outcomes. Frame every bullet using action, technical mechanism, and measurable result:',
        ],
        bullets: [
          'Weak Bullet: "Built backend APIs using Node.js and PostgreSQL for the e-commerce team."',
          'Strong Remote Bullet: "Designed and shipped idempotent Stripe webhook handlers and PostgreSQL row-level locking in Node.js, eliminating duplicate order creation and sustaining 99.98% checkout reliability across 45k monthly transactions."',
          'Weak Bullet: "Worked on React frontend and improved page speed."',
          'Strong Remote Bullet: "Reduced Largest Contentful Paint (LCP) from 3.8s to 1.4s in Next.js by introducing route-level code splitting, server-side caching, and image optimization, lifting mobile conversion by 11%."',
          'Cover Note Hook: "I noticed your team works asynchronously across EMEA and US Eastern time zones. In my last role, I authored 12 technical RFCs and maintained a 24-hour PR review SLA while overlapping 5 hours daily with EST stakeholders."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Typical Loop & Model Answers',
        body: [
          'Remote engineering hiring pipelines typically follow four stages: (1) 20-minute recruiter screen covering timezone overlap, compensation alignment, and motivation; (2) 60-minute practical pair-programming or take-home review; (3) 60-minute system design deep dive on Excalidraw or Miro; and (4) behavioral & async collaboration panel.',
          'Sample Question 1: "Tell me about a time you were blocked while teammates in another timezone were offline." Model Answer Strategy: Explain how you isolated the issue independently (checked logs, wrote a minimal reproduction, reviewed git blame), posted a single high-context message with two proposed options and a clear fallback deadline, and switched to a parallel ticket so zero engineering hours were wasted.',
          'Sample Question 2: "How do you decide when a piece of code is ready to merge in a remote team?" Model Answer Strategy: Emphasize automated CI checks, meaningful unit/integration tests covering edge cases, small reviewable PR diffs, clear PR description with screenshots or curl examples, and explicit rollback plans for risky migrations.',
        ],
      },
    ],
  },
  {
    slug: 'remote-customer-support-career-and-assessment-guide',
    title: 'Remote Customer Support & Technical Support Coaching: Skills, Written Tests & Interview Answers',
    category: 'Support Coaching',
    readTime: '11 min read',
    publishedAt: '2025-03-14',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'How to break into and excel in remote Customer Support and Technical Support roles: decoding employer expectations, passing Zendesk and tone writing assessments, and framing non-remote service experience.',
    keyTakeaways: [
      'Remote support hiring is decided primarily by written empathy, clarity under pressure, and structured troubleshooting—not just years in a call center.',
      'Prepare three sample ticket responses (angry billing refund, bug triage, feature request decline) before you apply.',
      'Familiarize yourself with core helpdesk workflows in Zendesk, Intercom, Help Scout, and Loom bug reproduction.',
      'Quantify resolution metrics: CSAT score, First Response Time (FRT), ticket volume, and documentation articles authored.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Why Support Teams Screen So Strictly for Writing',
        body: [
          'Remote SaaS companies rely on written tickets, live chat, and help-center documentation to serve global users. When a job post asks for "exceptional written communication," "curiosity for troubleshooting," and "experience with Zendesk or Intercom," hiring managers are testing whether you can calm a frustrated user in three short paragraphs without escalating unnecessarily.',
          'Even if you have never worked in SaaS before—perhaps your background is retail, hospitality, banking, or teaching—you already possess the core behavioral skills: de-escalation, active listening, and process adherence. Your job is to translate those offline strengths into digital support signals.',
        ],
        bullets: [
          '"Helpdesk software experience" -> Complete the free Zendesk or HubSpot Service Hub fundamentals course and explore Help Scout trial documentation so you understand macros, tags, SLAs, and ticket routing.',
          '"Technical troubleshooting" -> Practice inspecting browser DevTools Console/Network tabs, clearing cache, reading HTTP status codes (401, 403, 404, 500), and recording crisp bug steps for engineers.',
          '"Self-directed time management" -> Highlight how you hit daily KPIs independently and maintained accurate CRM notes without supervisor micromanagement.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Most remote support applications include a mandatory written prompt or take-home customer email scenario. Complete this preparation checklist so you ace those screens consistently:',
        ],
        bullets: [
          'Write 3 practice customer responses: (1) Politely declining an out-of-policy refund while preserving goodwill; (2) Walking a non-technical user through clearing cookies and capturing a HAR file; (3) Responding to an outage with transparent next steps.',
          'Test your typing speed and accuracy: Aim for 55+ WPM with clean grammar and formatting (short paragraphs, bulleted steps, bolded UI labels).',
          'Learn basic API & browser debugging: Know how to ask for OS/browser version, reproduction steps, account email, and screenshot/Loom video in a single reply so you avoid back-and-forth delays.',
          'Set up a quiet workspace with reliable internet and headset audio for live role-play calls.',
        ],
        callout: {
          title: 'The "Single-Touch Resolution" Mindset',
          text: 'Great remote support agents anticipate the customer’s next question. Always answer the immediate issue, provide the exact link or step-by-step fix, and confirm what happens next.',
        },
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Translating Offline Service to Remote Support',
        body: [
          'Avoid generic duty lists like "Answered customer phones and emails." Replace them with volume, quality, and documentation impact:',
        ],
        bullets: [
          'Weak Bullet: "Helped customers with account issues and complaints every day."',
          'Strong Remote Bullet: "Resolved 65+ daily multi-channel inquiries with a 96.8% customer satisfaction rating and <15-minute first response time by creating standardized troubleshooting checklists."',
          'Career-Switcher Bullet (Retail/Hospitality): "De-escalated high-stress billing and service disputes for 200+ weekly guests, maintaining 98% positive feedback and training 6 new hires on CRM documentation standards."',
          'Documentation Bullet: "Authored 18 step-by-step FAQ guides for recurring onboarding errors, cutting repeat user inquiries by 22% within 60 days."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Written Scenarios & Behavioral Questions',
        body: [
          'Expect a 3-stage process: (1) Written application + 2–3 mock customer ticket replies; (2) 30-minute video screen assessing empathy, coachability, and schedule fit; (3) Live troubleshooting role-play or paid trial shift.',
          'Sample Ticket Prompt: "A customer writes: Your app charged me twice and deleted my team’s project! Fix this NOW or I’m canceling." Model Approach: Acknowledge frustration immediately without defensiveness, take ownership of investigating both the duplicate charge and project recovery, state the exact immediate action you are taking (e.g., initiating a refund check and escalating restore logs), and give a concrete timeframe for your follow-up.',
          'Sample Interview Question: "How do you handle a bug you don’t know how to solve?" Model Answer: Explain your verification steps first (reproduce in incognito, check status page and internal knowledge base, review recent release notes), then describe writing a concise escalation note for engineering containing account ID, browser/OS, exact steps, console errors, and customer urgency.',
        ],
      },
    ],
  },
  {
    slug: 'remote-product-manager-hiring-and-case-study-guide',
    title: 'Remote Product Manager Coaching: Decoding Requirements, PRD Samples & Case Study Prep',
    category: 'Product Coaching',
    readTime: '11 min read',
    publishedAt: '2025-03-18',
    updatedAt: '2026-11-22',
    author: {
      name: 'David Chen',
      role: 'Distributed Engineering Advisor at Remote Jobs HQ',
    },
    excerpt:
      'How distributed product teams evaluate Product Manager candidates: proving async stakeholder alignment, writing sharp PRDs, and excelling in remote product-sense and execution case studies.',
    keyTakeaways: [
      'In remote companies, Product Managers lead through written clarity—PRDs, roadmap narratives, and async decision logs—rather than hallway conversations.',
      'Bring a redacted or original 2-page Product Teardown or PRD sample to prove your structured thinking before interviews start.',
      'Prepare frameworks for prioritization (RICE, impact vs. effort), experiment design, and diagnosing metric drops.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Why Remote PMs Are Judged as Writers First',
        body: [
          'When remote employers list "cross-functional leadership," "data-driven prioritization," and "experience shipping B2B or B2C software," they are looking for someone who can keep engineers, designers, and executives aligned without constant status meetings.',
          'If you are transitioning from project management, engineering, design, or operations into Product Management, emphasize moments where you owned a user problem end-to-end: interviewed users, defined scope trade-offs, partnered with builders to ship, and measured post-launch adoption.',
        ],
        bullets: [
          '"Data-driven decision making" -> Demonstrate comfort writing basic SQL or analyzing funnels in Mixpanel, Amplitude, or PostHog to validate hypotheses.',
          '"Cross-functional alignment" -> Show how you use async Loom updates, Notion decision docs, and Linear/Jira milestones to prevent scope creep.',
          '"Customer discovery" -> Highlight structured user interviews, win/loss analysis, and turning qualitative feedback into prioritized roadmap bets.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Stand out in competitive remote PM pipelines by assembling tangible product artifacts before sending your resume:',
        ],
        bullets: [
          'Publish 1 Product Teardown (Notion or PDF): Pick a remote-first SaaS product (or the company you are applying to), identify a friction point in onboarding, propose a scoped MVP fix, and define success metrics and guardrail metrics.',
          'Prepare a clean 1-page PRD template: Include Problem Statement, Target Persona, Evidence/Data, Non-Goals, User Flows, Edge Cases, and Rollout/Experiment Plan.',
          'Drill 3 core PM interview pillars: Product Sense (designing for a clear user segment), Execution & Metrics (diagnosing a 15% drop in retention), and Async Leadership (resolving engineering vs. sales priority conflicts).',
        ],
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Framing Product Outcomes',
        body: [
          'Avoid listing ceremonies ("Ran daily standups and sprint planning"). Remote VPs of Product care about business outcomes and validated learning:',
        ],
        bullets: [
          'Weak Bullet: "Managed product backlog and wrote user stories for the mobile app."',
          'Strong Remote Bullet: "Owned self-serve onboarding roadmap across a 7-person distributed squad; launched progressive profiling and interactive checklists that lifted Day-7 activation from 31% to 44% (+13 pts)."',
          'Strong Transition Bullet: "Partnered with 18 enterprise customer calls to diagnose churn drivers, authoring a scoped API integration spec that unblocked $420k in renewal ARR."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Case Study Walkthroughs',
        body: [
          'Remote PM loops frequently feature a take-home product spec or a 45-minute live case study over FigJam/Miro.',
          'Sample Question: "Daily Active Users dropped 12% yesterday. Walk me through your investigation." Model Structure: Clarify whether the metric is global or regional and check data logging integrity first; segment by platform (iOS/Android/Web), user cohort (new vs. returning), and funnel step; check recent code deployments, third-party outages, or marketing campaign shifts; propose immediate mitigation and long-term monitoring.',
          'Sample Question: "How do you keep a distributed engineering team aligned without meeting fatigue?" Model Answer: Establish weekly written milestone updates, record 3-minute Loom context videos at sprint kickoff, maintain a single source of truth for spec decisions, and reserve live calls strictly for ambiguous trade-offs.',
        ],
      },
    ],
  },
  {
    slug: 'remote-data-analyst-portfolio-and-sql-prep-guide',
    title: 'Remote Data Analyst Coaching: SQL Prep, BI Portfolios & Take-Home Case Studies',
    category: 'Data Coaching',
    readTime: '11 min read',
    publishedAt: '2025-03-22',
    updatedAt: '2026-11-22',
    author: {
      name: 'David Chen',
      role: 'Distributed Engineering Advisor at Remote Jobs HQ',
    },
    excerpt:
      'How to get hired into remote Data Analyst and Analytics Engineer roles: mastering SQL window functions, building business-first BI portfolios, and acing take-home data challenges.',
    keyTakeaways: [
      'Hiring managers test whether you can translate messy business questions into reliable SQL queries and executive-ready recommendations.',
      'Build 2 end-to-end portfolio projects using real business metrics (retention cohorts, SaaS MRR, funnel conversion) rather than generic iris/titanic datasets.',
      'Practice SQL joins, CTEs, date bucketing, and window functions (`ROW_NUMBER`, `LAG`, running totals) under realistic conditions.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: What Data Teams Actually Test',
        body: [
          'Remote data postings consistently emphasize "advanced SQL," "BI dashboarding (Looker, Tableau, Power BI, Metabase)," and "ability to communicate insights to non-technical stakeholders."',
          'Why? Because in a remote company, executives rely on asynchronous dashboards and written insight memos to make decisions. If your dashboard has unclear definitions or requires a 30-minute call to explain, it fails its purpose.',
        ],
        bullets: [
          '"Advanced SQL" -> Means writing readable CTEs, handling NULLs safely, avoiding fan-out join duplicates, and using window functions for cohort retention and rolling averages.',
          '"Data storytelling" -> Means leading every analysis with a 3-sentence executive summary ("Here is what changed, why it matters, and what action we recommend") before showing charts.',
          '"Python / dbt familiarity" -> Shows you can automate repetitive cleaning scripts and build modular, tested transformation models.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Complete these concrete steps to build undeniable proof-of-work for remote analytics recruiters:',
        ],
        bullets: [
          'Build 2 business-realistic projects: (1) SaaS Subscription Cohort & Churn Analysis in SQL + Tableau/Power BI; (2) E-commerce Funnel Drop-off & Attribution Report with clear revenue recommendations.',
          'Host SQL code cleanly on GitHub with documented assumptions, data dictionary, and screenshots of final dashboards.',
          'Practice 15 timed SQL challenges covering multi-table joins, cohort retention, deduplication (`QUALIFY` / `ROW_NUMBER`), and month-over-month growth calculations.',
        ],
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Quantify Business Decisions Influenced',
        body: [
          'Do not just list tools ("Used SQL, Excel, and Tableau"). Show what business decision changed because of your analysis:',
        ],
        bullets: [
          'Weak Bullet: "Created weekly Tableau dashboards and wrote SQL queries for marketing."',
          'Strong Remote Bullet: "Built automated SQL/dbt attribution models and Looker executive dashboards across 6 acquisition channels, identifying $18k/month in underperforming ad spend and improving blended CAC by 19%."',
          'Strong Entry/Transition Bullet: "Analyzed 120k customer support records in Python and SQL to isolate top 3 onboarding friction points, guiding product fixes that reduced ticket volume by 14%."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Take-Home Datasets & Live SQL',
        body: [
          'Expect a live SQL coding screen (30–45 minutes) plus a take-home business case study where you receive CSVs or database credentials and must return a slide deck or Notion memo.',
          'Take-Home Winning Formula: Always document data quality anomalies you discovered (duplicate IDs, missing timestamps, currency mismatches), state your metric definitions explicitly, include clean charts with direct takeaways in titles, and close with 3 prioritized next steps.',
        ],
      },
    ],
  },
  {
    slug: 'remote-digital-marketing-and-seo-career-guide',
    title: 'Remote Digital Marketing & SEO Coaching: Campaign Portfolios, Metrics & Interview Prep',
    category: 'Marketing Coaching',
    readTime: '10 min read',
    publishedAt: '2025-03-26',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'A practical guide to landing remote roles in SEO, Content Marketing, Paid Acquisition, and Growth: proving ROI, building campaign teardown portfolios, and answering attribution interview questions.',
    keyTakeaways: [
      'Remote marketing teams hire for measurable pipeline and revenue contribution—not vanity impressions or likes.',
      'Bring 2 concise campaign case studies or SEO audit teardowns showing your research, hypothesis, execution, and conversion metrics.',
      'Demonstrate fluency in GA4, Google Search Console, CRM attribution (HubSpot/Salesforce), and AI-assisted editorial QA.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Separating Execution from Vanity Metrics',
        body: [
          'Whether a remote job asks for "technical & on-page SEO," "paid acquisition (Meta/Google Ads)," or "lifecycle email marketing," the underlying expectation is identical: predictable customer acquisition at a sustainable Customer Acquisition Cost (CAC).',
          'Beginners and freelancers can prove this even without enterprise budgets by documenting small experiments, personal niche sites, newsletter growth, or pro-bono audits for local businesses.',
        ],
        bullets: [
          '"SEO & Content Strategy" -> Show keyword intent mapping, internal linking architecture, search console click-through optimization, and conversion tracking.',
          '"Lifecycle & Email Marketing" -> Show segmentation logic, A/B subject tests, onboarding drip sequences, and activation/retention lift.',
          '"Paid Growth" -> Show creative testing matrices, landing page conversion optimization (CRO), and ROAS/CAC payback calculations.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Prepare these concrete assets before submitting remote marketing applications:',
        ],
        bullets: [
          'Create a 3-slide Portfolio Deck (Notion or PDF): Each slide summarizes 1 campaign or audit—Goal, Hypothesis, Execution, and Quantified Result.',
          'Audit the target company before your interview: Run a quick check of their blog search visibility, onboarding emails, or landing page messaging so you arrive with two constructive ideas.',
          'Refresh free analytics certifications: Ensure you can comfortably read GA4 acquisition reports, Search Console queries, and UTM tracking parameters.',
        ],
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Connect Channels to Revenue',
        body: [
          'Frame every marketing bullet around traffic quality, conversion rate, pipeline, or retention:',
        ],
        bullets: [
          'Weak Bullet: "Managed company blog, SEO keywords, and social media accounts."',
          'Strong Remote Bullet: "Scaled organic search traffic from 8k to 42k monthly sessions in 9 months by launching 35 bottom-of-funnel comparison guides, generating 190+ qualified demo requests."',
          'Strong Lifecycle Bullet: "Redesigned 7-day trial email onboarding sequence in Customer.io, raising free-to-paid conversion from 6.2% to 9.8%."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Growth Experiments & Attribution',
        body: [
          'Common Interview Prompt: "If we gave you $5,000 and 30 days to test a new growth channel, how would you structure it?" Model Answer: Define a single clear conversion goal, pick one high-intent hypothesis based on existing customer ICP data, allocate 70% to execution and 30% to landing page variants, establish a minimum statistical/conversion threshold before scaling, and document learnings asynchronously regardless of outcome.',
        ],
      },
    ],
  },
  {
    slug: 'remote-virtual-assistant-and-operations-playbook',
    title: 'Remote Virtual Assistant & Executive Operations Coaching: Tools, Tests & Client Interviews',
    category: 'Operations Coaching',
    readTime: '10 min read',
    publishedAt: '2025-03-30',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'How to qualify for high-paying remote Virtual Assistant, Executive Assistant, and Business Operations roles: mastering Notion, calendar triage, SOP writing, and discovery interviews.',
    keyTakeaways: [
      'Top-paying Executive Assistant and Operations roles pay for proactive systems thinking—not passive task-taking.',
      'Build a sample Notion Operations Hub (meeting notes template, travel itinerary, SOP tracker) to showcase during interviews.',
      'Practice inbox triage, multi-timezone calendar scheduling, and clear executive briefing memos.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Why Founders Hire Remote Operations Partners',
        body: [
          'When founders or executives advertise for a "detail-oriented Virtual Assistant" or "Remote Executive Assistant," they are overwhelmed by fragmented calendars, unorganized SOPs, and dropped follow-ups across time zones.',
          'They want someone who spots gaps before being asked, writes clean Standard Operating Procedures (SOPs), and protects executive focus time.',
        ],
        bullets: [
          '"Calendar & inbox management" -> Proving you understand timezone math (UTC/EST/PST/CET), priority tagging, and polite gatekeeping.',
          '"Systems & automation" -> Familiarity with Notion, Asana/ClickUp, Google Workspace, Slack workflows, and basic Zapier/Make automations.',
          '"Discretion & reliability" -> Demonstrating structured password security (1Password/Bitwarden) and confidential document handling.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Assemble these practical operations assets before applying:',
        ],
        bullets: [
          'Build a demo Notion Workspace: Include a Sample Executive Weekly Brief, Travel & Logistics Checklist, and Vendor Invoice Tracker.',
          'Practice a 10-minute inbox triage exercise: Categorize 15 mock emails into Urgent Action, Delegate, Schedule, and Archive with draft replies.',
          'Prepare a 60-second Loom introduction: Founders hiring remote EAs frequently screen for warm, crisp communication and polished presentation.',
        ],
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Show Time Saved & Systems Built',
        body: [
          'Highlight operational leverage rather than generic clerical phrases:',
        ],
        bullets: [
          'Weak Bullet: "Scheduled meetings, answered emails, and booked flights for the CEO."',
          'Strong Remote Bullet: "Managed complex multi-timezone calendar and inbox triage for 2 C-level executives across US/EU time zones, reclaiming 10+ leadership hours weekly and standardizing 22 company SOPs in Notion."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Scenario Questions',
        body: [
          'Sample Question: "Two urgent meetings are double-booked while the founder is traveling—what do you do?" Model Answer: Assess strategic priority of each attendee, propose an immediate reschedule window with clear alternative times for the lower-urgency stakeholder, update the calendar invite with travel buffer and briefing notes, and send the founder a single concise summary message confirming the resolution.',
        ],
      },
    ],
  },
];
