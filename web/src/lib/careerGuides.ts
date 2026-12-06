import { CareerGuide } from './careerGuidesTypes';
import { CAREER_GUIDES_TRACKS } from './careerGuidesTracks';

export type { CareerGuide, CareerGuideSection } from './careerGuidesTypes';

const FOUNDATIONAL_GUIDES: CareerGuide[] = [
  {
    slug: 'how-to-land-a-high-paying-remote-job',
    title: 'How to Land a High-Paying Remote Job: The Complete Coaching Playbook',
    category: 'Career Strategy',
    readTime: '11 min read',
    publishedAt: '2025-01-15',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'A step-by-step tactical coaching playbook for positioning your resume for asynchronous teams, decoding remote employer expectations, passing distributed interviews, and negotiating global compensation.',
    keyTakeaways: [
      'Quantify asynchronous impact on your resume: highlight written documentation, self-directed delivery, and cross-timezone collaboration.',
      'Target remote-first companies that benchmark compensation to role impact rather than local cost of living.',
      'Build a public proof-of-work portfolio (GitHub, case studies, technical RFCs, or live demos) to bypass standard ATS filters.',
      'Treat the written application and screening prompt as your first asynchronous communication evaluation.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Why Remote Hiring Works Differently',
        body: [
          'When a distributed company hires across multiple time zones, the primary risk a hiring manager evaluates is not just technical competence—it is autonomous execution and written clarity. In a traditional co-located office, managers rely on visual presence and ad-hoc shoulder taps to unblock projects. In a 100% remote organization, every project moves forward through written specifications, pull requests, design docs, and asynchronous status updates.',
          'Candidates who treat remote job applications the same way they treat local applications often stall at the initial screening stage. Every touchpoint—from your resume summary to your cover note—must prove that you already operate like a seasoned distributed professional.',
        ],
        bullets: [
          '"Self-starter / autonomous" -> Means you unblock yourself by reading docs, searching logs, and proposing clear next steps instead of waiting passively for instructions.',
          '"Strong written communication" -> Means your emails, Slack threads, and docs are concise, structured with headings/bullets, and require minimal back-and-forth.',
          '"Cross-timezone collaboration" -> Explicitly list your primary working timezone and daily overlap window with US Eastern/Pacific or European CET teams.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist Before Applying',
        body: [
          'Before sending out 50 applications blindly, complete this focused 5-step readiness audit:',
        ],
        bullets: [
          'Build one clickable Proof-of-Work artifact: A 90-second Loom video walkthrough, a 1-page Notion case study, or a clean GitHub repository linked right under your resume header.',
          'Audit your remote collaboration stack: Make sure you have hands-on familiarity with Slack/Discord etiquette, Notion/Confluence documentation, Linear/Jira ticket workflows, and Loom async video.',
          'Prepare a clean single-column PDF resume: Strip multi-column tables, skill progress bars, and decorative icons that break Greenhouse, Lever, and Ashby ATS parsers.',
          'Verify your home office reliability: Test upload/download speeds, headphone microphone clarity, neutral camera framing, and backup hotspot internet.',
        ],
        callout: {
          title: 'Pro Tip: The Proof-of-Work Link',
          text: 'Include a concise 90-second Loom video walkthrough or a 1-page Notion case study linked at the top of your resume. Tangible work samples give remote hiring managers immediate confidence in your communication style before scheduling live video calls.',
        },
      },
      {
        heading: '3. Resume & Cover Note Strategy: Before vs. After Framing',
        body: [
          'Hiring teams scan remote resumes in under 10 seconds looking for measurable ownership rather than passive job duties:',
        ],
        bullets: [
          'Weak Bullet: "Responsible for frontend features and team meetings."',
          'Strong Remote Bullet: "Architected and shipped a multi-region checkout flow across 4 time zones using React and TypeScript, lifting conversion by 14% with zero post-launch regressions."',
          'Weak Cover Note: "Please find my resume attached for the remote position."',
          'Strong Cover Note: "Over the last 3 years working with distributed US and EU stakeholders, I authored 20+ technical specs and led async sprint handoffs that cut delivery bottlenecks by 30%. Here is a 2-minute case study of my recent work: [Link]."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Typical Loop & Sample Answers',
        body: [
          'Most vetted remote companies follow a 4-stage hiring pipeline: (1) Recruiter alignment screen, (2) Practical take-home assessment or live pairing, (3) Cross-functional systems or portfolio deep dive, and (4) Executive/culture alignment.',
          'Sample Question: "How do you stay visible and accountable when working 100% remotely?" Strong Answer: Explain your daily rhythm—posting concise morning priorities in the team channel, writing self-contained ticket updates with links and blockers, recording short Loom demos for finished work, and documenting decisions in Notion so teammates across time zones never have to chase you for status.',
          'Compensation Negotiation Strategy: Wait until you reach the offer stage or final alignment before locking numbers, research remote pay bands by role tier, and negotiate total compensation (base + equity + home-office stipend + learning budget + paid time off).',
        ],
      },
    ],
  },
  {
    slug: 'remote-jobs-for-africans-and-international-applicants',
    title: 'How to Land International Remote Jobs from Nigeria and Across Africa',
    category: 'Global Careers',
    readTime: '12 min read',
    publishedAt: '2025-02-15',
    updatedAt: '2026-11-22',
    author: {
      name: 'David Chen',
      role: 'Distributed Talent Advisor at Remote Jobs HQ',
    },
    excerpt:
      'A complete coaching guide for professionals in Nigeria, Kenya, Ghana, South Africa, and Egypt seeking USD/EUR remote contracts with global companies: eligibility, payment setup, resume framing, and interview strategy.',
    keyTakeaways: [
      'Focus specifically on "Worldwide / Anywhere" and EMEA-aligned roles where GMT/WAT/EAT timezone overlap is a competitive advantage.',
      'Understand contractor agreements vs. Employer of Record (EOR) hiring channels (Deel, Remote.com, Oyster).',
      'Set up reliable international payment channels (USD Domiciliary Accounts, Payoneer, Geegpay, Wise) before entering final offer stages.',
      'Proactively prove power backup, dual-ISP failover, and quiet studio audio during your screening interviews.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: Regional Eligibility & Timezone Advantage',
        body: [
          'Many international applicants waste months applying to roles labeled "Remote (US Only)" that legally require US work authorization and W-2 payroll status. Instead, focus your energy on companies hiring globally via "Worldwide / Work From Anywhere" or "EMEA" tracks.',
          'West Africa (WAT / UTC+1) and East Africa (EAT / UTC+3) enjoy near-perfect overlap with European business hours and 4–6 hours of daily overlap with US East Coast teams (EST / UTC-5). Position this overlap explicitly as an asset for customer support coverage and asynchronous engineering handoffs.',
        ],
        bullets: [
          '"EMEA / Worldwide Remote" -> Means the company already uses international contractor agreements or Employer of Record (EOR) platforms like Deel, Remote, or Oyster.',
          '"4+ hours overlap with EST/CET" -> Calculate and state your exact overlap window in UTC directly on your resume header.',
          '"Strong async habits" -> Highlight any experience working with distributed clients, freelance platforms, open-source maintainers, or remote study groups.',
        ],
      },
      {
        heading: '2. Step-by-Step Preparation Checklist: Infrastructure & Payouts',
        body: [
          'Prepare both your technical workstation and your financial rails before final-round interviews:',
        ],
        bullets: [
          'Build dual-ISP failover: Pair primary fiber/broadband with a 5G/4G LTE backup router so a single network drop never interrupts a live interview.',
          'Power backup readiness: Maintain an inverter, lithium power station, or UPS capable of sustaining your laptop, monitor, and router for 8+ hours.',
          'Verify payment channels: Have an active USD Domiciliary Account or verified cross-border payout profile (Geegpay, Grey, Payoneer, or Wise) ready to receive contractor invoices.',
          'Publish international proof-of-work: Host live demos, GitHub repositories, or Notion case studies on clean public URLs so hiring managers worldwide can evaluate your output immediately.',
        ],
        callout: {
          title: 'Essential Financial Setup Checklist',
          text: 'Know the difference between an EOR (Employer of Record, where Deel/Remote handles local tax deductions and local currency payroll) and an Independent Contractor B2B agreement (where you invoice monthly in USD/EUR and manage local taxes independently).',
        },
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Removing Friction for Global Recruiters',
        body: [
          'Make it effortless for an overseas recruiter to confirm your eligibility and operational readiness in 5 seconds:',
        ],
        bullets: [
          'Header Format: "Lagos, Nigeria (UTC+1) | Full Overlap with EMEA & 5 Hours Daily Overlap with US Eastern (EST) | Ready for Global Contractor / EOR Onboarding"',
          'Strong Bullet: "Delivered full-stack TypeScript features for a London-based fintech client across a 12-month remote contract, maintaining 100% sprint predictability and asynchronous documentation in Linear."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Answering Infrastructure Questions',
        body: [
          'Hiring managers who have not previously hired in emerging markets may quietly wonder about power stability, internet speed, and payment logistics.',
          'Proactive Winning Answer: During your introductory call, naturally weave in: "My home office runs on dedicated fiber with an automatic 5G hotspot backup and inverter power, so I stay online reliably throughout EMEA and US Eastern overlap hours, and I am already set up for Deel/international invoicing." Addressing this early removes unspoken hesitation immediately.',
        ],
      },
    ],
  },
  {
    slug: 'entry-level-no-experience-remote-jobs-guide',
    title: 'How to Break Into Entry-Level Remote Work With No Prior Remote Experience',
    category: 'Career Transition',
    readTime: '11 min read',
    publishedAt: '2025-02-18',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'A realistic 14-day blueprint for transitioning from offline jobs or university into your first remote role across Customer Experience, QA Testing, Operations, Data Curation, and Sales Development.',
    keyTakeaways: [
      'Target proven entry-level remote gateways: Customer Support, Technical Writing, Data Annotation/Curation, Manual QA Testing, and BDR/SDR roles.',
      'Translate in-person customer service, retail, teaching, or administrative skills into measurable remote communication metrics.',
      'Complete free domain-specific certifications (HubSpot, Zendesk, Google Data Analytics) and build 2 public work samples in 14 days.',
    ],
    sections: [
      {
        heading: '1. Decode the Qualifications: The 5 Best Entry-Level Remote Gateways',
        body: [
          'Landing a senior engineering or product leadership role with zero experience is unrealistic, but distributed companies continuously hire detail-oriented, coachable beginners across five operational tracks:',
        ],
        bullets: [
          'Customer Experience & Support: Resolving tickets via Zendesk, Intercom, or email with clear empathy and structured troubleshooting.',
          'Sales Development Representative (SDR / BDR): Researching B2B leads, personalizing outbound emails, and booking software demos.',
          'Data Annotation & AI Quality Evaluation: Auditing LLM responses, labeling datasets, and verifying factual accuracy against style rubrics.',
          'Junior QA & Manual Software Testing: Running regression checklists, filing reproducible bug reports in Jira, and verifying cross-browser UI.',
          'Virtual Operations & Community Moderation: Coordinating schedules, updating SOPs in Notion, and moderating Discord/Slack user groups.',
        ],
      },
      {
        heading: '2. Step-by-Step 14-Day Preparation Checklist',
        body: [
          'Instead of applying with an empty resume, invest 14 days building undeniable entry-level proof:',
        ],
        bullets: [
          'Days 1–4: Pick ONE gateway role and complete a free recognized badge (HubSpot Inbound Sales, Zendesk Customer Service, or Google Workspace / Analytics fundamentals).',
          'Days 5–9: Build 2 practical work samples in Notion—for QA, write 10 detailed bug reports with screenshots on a real public web app; for Support, write 5 empathetic mock help-desk replies; for SDR, research 15 target companies and draft 3 personalized cold emails.',
          'Days 10–14: Record a crisp 60-second Loom introduction explaining your background, reliability, and link your Notion portfolio right at the top of your resume.',
        ],
        callout: {
          title: 'The Free Certification + Sample Combo',
          text: 'A free certification paired with a real Notion work sample beats 90% of entry-level applicants who submit a generic CV with zero proof of skill.',
        },
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Translating Non-Remote Backgrounds',
        body: [
          'Reframe offline work (retail, teaching, banking, hospitality, campus clubs) around written accuracy, tool adoption, and independent problem solving:',
        ],
        bullets: [
          'Weak Bullet: "Worked as a cashier and helped shoppers find items."',
          'Strong Transferable Bullet: "Handled 80+ daily customer inquiries in a high-volume retail environment, maintaining 99% POS accuracy, resolving billing disputes calmly, and onboarding 4 new associates."',
          'Weak Bullet: "Taught high school English."',
          'Strong Transferable Bullet: "Designed structured digital lesson plans in Google Docs, graded 120+ weekly written assignments with actionable feedback, and maintained 95% parent-communication responsiveness."',
        ],
      },
      {
        heading: '4. Interview & Assessment Insights: Passing Your First Remote Screen',
        body: [
          'Sample Question: "You have never worked remotely before—how do we know you will stay productive without a manager nearby?" Strong Answer: Walk through your concrete daily system—dedicated quiet desk, time-blocked calendar, daily written check-ins, clear task tracking in Notion/Trello, and examples of past projects or certifications you completed independently on deadline.',
        ],
      },
    ],
  },
  {
    slug: 'building-an-ats-optimized-remote-resume-and-portfolio',
    title: 'Building an ATS-Optimized Remote Resume & Proof-of-Work Portfolio',
    category: 'Resume & Portfolio',
    readTime: '10 min read',
    publishedAt: '2025-02-12',
    updatedAt: '2026-11-22',
    author: {
      name: 'Elena Rostova',
      role: 'Head of Talent & Editorial at Remote Jobs HQ',
    },
    excerpt:
      'Turn your resume from a passive job history into a high-conversion document built for Greenhouse, Lever, and Ashby ATS scorecards—complete with bullet formulas and cover letter templates.',
    keyTakeaways: [
      'Use clean single-column formatting with standard section headers so ATS parsers extract 100% of your experience accurately.',
      'Structure every bullet point using the Impact-First formula: Accomplished [X] as measured by [Y], by executing [Z].',
      'Include direct clickable links to live work, case studies, or technical writing right below your name.',
    ],
    sections: [
      {
        heading: '1. Decode ATS Screening: Why Graphic Resumes Get Rejected',
        body: [
          'Multi-column Canva PDFs with skill progress bars, floating text boxes, or embedded tables frequently scramble when parsed by Greenhouse, Lever, Ashby, and Workday. If the parser merges two columns into gibberish, your application gets filtered out before a human ever sees it.',
          'Stick to a clean, high-contrast single-column layout in standard PDF format with clear section headers: Summary, Skills & Remote Stack, Experience, Proof-of-Work Projects, and Education.',
        ],
        bullets: [
          'Include your target role title, working timezone (e.g., UTC+1 / EST overlap), and clickable portfolio/LinkedIn/GitHub URLs directly in the header.',
          'Mirror exact domain terminology from the job category naturally (e.g., "PostgreSQL," "Zendesk," "CI/CD," "SQL," "SEO") without keyword stuffing.',
        ],
      },
      {
        heading: '2. Step-by-Step Resume & Portfolio Audit Checklist',
        body: [
          'Run every application document through this 5-point quality check:',
        ],
        bullets: [
          'Test ATS readability: Copy-paste all text from your exported PDF into Notepad. If the reading order scrambles, simplify your layout immediately.',
          'Check link accessibility: Open your portfolio, GitHub, and Notion links in an Incognito browser window to verify nothing is locked behind "Request Access."',
          'Trim fluff: Remove "References available upon request," home street addresses, and generic objective statements.',
        ],
      },
      {
        heading: '3. Resume & Cover Letter Strategy: Impact-First Bullets Across Disciplines',
        body: [
          'Recruiters spend 7–10 seconds on an initial scan. Make measurable outcomes jump off the page:',
        ],
        bullets: [
          'Engineering: "Reduced API p95 latency by 42% (from 480ms to 275ms) by redesigning PostgreSQL indexing and Redis caching layers for 1.2M daily active users."',
          'Product & Design: "Led end-to-end redesign of self-serve onboarding flow, lifting 14-day trial-to-paid conversion from 8.4% to 13.1%."',
          'Marketing & Sales: "Generated $1.8M in qualified enterprise pipeline across North America and EMEA via targeted outbound and SEO content clusters."',
          'Customer Support & Operations: "Maintained 98.4% CSAT across 1,400+ monthly tickets while authoring 45 self-service knowledge base articles that deflected 28% of repetitive inquiries."',
        ],
      },
      {
        heading: '4. Cover Note Insights: The 3-Paragraph High-Response Structure',
        body: [
          'When a form gives you an optional cover letter or "Why do you want to work here?" box, never leave it blank. Use three crisp paragraphs: (1) Specific hook connecting your core strength to the team’s product/mission; (2) Two quantified achievements proving autonomous remote execution; (3) Direct link to your relevant proof-of-work sample and timezone availability.',
        ],
      },
    ],
  },
  {
    slug: 'asynchronous-communication-playbook-for-distributed-teams',
    title: 'The Asynchronous Communication Playbook for Distributed Teams',
    category: 'Remote Productivity',
    readTime: '10 min read',
    publishedAt: '2025-02-02',
    updatedAt: '2026-11-22',
    author: {
      name: 'David Chen',
      role: 'Distributed Engineering Advisor at Remote Jobs HQ',
    },
    excerpt:
      'How top engineers, product managers, and support specialists write crisp RFCs, eliminate meeting fatigue, pass async interviews, and collaborate seamlessly across 12+ time zones.',
    keyTakeaways: [
      'Default to public channels and written specs over private direct messages so organizational knowledge remains searchable.',
      'Write messages with full context, proposed solutions, and deadlines so teammates can unblock you in a single reply.',
      'Reserve synchronous video meetings for high-bandwidth brainstorming, complex architecture debates, and 1-on-1 rapport.',
    ],
    sections: [
      {
        heading: '1. Decode Why "Async-First" Is Tested in Remote Interviews',
        body: [
          'Simply moving office habits onto Zoom creates exhaustion and bottlenecks. True remote-first organizations operate asynchronously by default: work does not wait for everyone to be online at the same minute. Instead, teams rely on clear written handoffs, self-contained pull requests, and documented decision logs.',
          'Mastering asynchronous communication not only makes you a high-impact performer once hired—it is also the exact competency hiring managers evaluate in every email, Slack trial, and take-home README.',
        ],
      },
      {
        heading: '2. Step-by-Step Async Habits Checklist',
        body: [
          'Adopt these four communication habits immediately:',
        ],
        bullets: [
          'Practice the "No-Hello" Rule: Never send "Hi, are you around?" and wait. State context, what you tried, and your proposed next step in one message.',
          'Use Clear Proposal Deadlines: "Unless I hear objections by 14:00 UTC tomorrow, I will proceed with Option A."',
          'Record 2-Minute Looms: When explaining visual UI bugs or multi-file architecture, a short screen recording replaces a 30-minute call.',
          'Write Decision Summaries: After any live video call, post a 5-bullet summary in the public channel tagging owners and due dates.',
        ],
      },
      {
        heading: '3. Writing Effective RFCs and Decision Documents',
        body: [
          'Before starting any multi-week project, elite remote professionals write a 1-to-2 page Request for Comments (RFC) or Product Spec. A strong spec includes: Problem Statement, Goals & Non-Goals, Proposed Architecture/Workflow, Alternatives Considered, and Rollout Plan.',
          'Sharing written specs allows teammates in Americas, EMEA, and APAC to review and comment thoughtfully on their own schedule, resulting in higher-quality engineering and product outcomes than rushed calls.',
        ],
      },
      {
        heading: '4. Interview Insights: Handling Async Conflict Scenarios',
        body: [
          'Common Interview Prompt: "Tell me about a time a written Slack or PR comment was misunderstood." Model Answer: Explain how you noticed rising tension in text, proactively suggested a quick 10-minute audio/video sync to restore warmth and shared context, aligned on the technical trade-off collaboratively, and posted a neutral written summary afterward so the decision remained documented.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-spot-and-avoid-remote-job-scams',
    title: 'How to Spot and Avoid Remote Job Scams: The Candidate Verification Guide',
    category: 'Candidate Safety',
    readTime: '9 min read',
    publishedAt: '2025-01-22',
    updatedAt: '2026-11-22',
    author: {
      name: 'Remote Jobs HQ Trust & Safety Team',
      role: 'Compliance & Verification Desk',
    },
    excerpt:
      'Protect your personal data and finances when searching for remote work online. Learn the 7 unmistakable red flags of fake job offers and how to independently verify any global employer.',
    keyTakeaways: [
      'Legitimate remote employers never ask candidates to pay for equipment, training, software licenses, or background checks.',
      'Real companies never extend full-time employment offers solely through Telegram, WhatsApp, or Signal text chats.',
      'Always verify that the recruiter’s email domain matches the company’s official corporate website.',
    ],
    sections: [
      {
        heading: '1. Decode How Remote Job Scams Operate',
        body: [
          'As remote work has expanded globally, opportunistic scammers have increasingly targeted job seekers with cloned corporate identities. These schemes exploit urgency, unusually high compensation for minimal skill, and unfamiliarity with international hiring norms.',
          'Understanding the exact playbook scammers use ensures you can spot fraudulent outreach within 30 seconds.',
        ],
      },
      {
        heading: '2. Step-by-Step Employer Verification Checklist',
        body: [
          'Before sharing personal documents or taking a screening test, verify these five checks:',
        ],
        bullets: [
          'Inspect the Exact Email Domain: If the company is "AcmeCorp.com", watch out for lookalikes like "careers-acmecorp.net", "@acmecorp-jobs.org", or free "@gmail.com" / "@outlook.com" addresses.',
          'Reject Text-Only Instant Offers: Real companies conduct live video interviews and structured assessments—never instant offers via Telegram, WhatsApp, or SMS.',
          'Zero Upfront Payments or Check Deposits: Never deposit a mailed/emailed check to "buy home-office equipment from our approved vendor." That is classic fake-check fraud.',
          'Protect Sensitive IDs Early: Never share passport scans, SSNs, national IDs, or bank routing numbers before completing live interviews and verifying a signed offer.',
          'Cross-Check the Official Careers Page: Visit the company’s main website independently and confirm the role exists or verify the recruiter’s profile on LinkedIn.',
        ],
        callout: {
          title: 'Report Suspicious Activity Instantly',
          text: 'If you ever encounter a suspicious communication claiming to represent an employer on our platform, contact our Trust & Safety team at SupportRemotehq@gmail.com so we can investigate and block the actor.',
        },
      },
      {
        heading: '3. What to Do If You Shared Information With a Scammer',
        body: [
          'If you suspect you interacted with a fraudulent recruiter: stop all communication immediately, do not send money or deposit checks, alert your bank if financial details were shared, change any reused passwords, and enable two-factor authentication on your email and financial accounts.',
        ],
      },
    ],
  },
];

export const CAREER_GUIDES: CareerGuide[] = [
  ...FOUNDATIONAL_GUIDES,
  ...CAREER_GUIDES_TRACKS,
];

export function getGuideBySlug(slug: string): CareerGuide | undefined {
  return CAREER_GUIDES.find((g) => g.slug === slug);
}
