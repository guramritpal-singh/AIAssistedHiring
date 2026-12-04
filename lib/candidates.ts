export type Stage = 'Sourced' | 'Applied' | 'Screening' | 'Interview' | 'Shortlisted' | 'Hired'

export interface WorkHistoryEntry {
  title: string
  company: string
  duration: string
}

export interface Candidate {
  id: number
  name: string
  role: string
  location: string
  match: number
  source: string
  stage: Stage
  email: string
  phone: string
  // Overall rank across the candidate pool, by AI match score
  rank: number
  skills: string[]
  strengths: string[]
  workHistory: WorkHistoryEntry[]
  aiNote: string
  // LinkedIn HA: high-intent signal & verified badge
  highIntent?: boolean
  verified?: boolean
  // LinkedIn HA: AI conversation starters
  conversationStarters: string[]
}

export const candidates: Candidate[] = [
  {
    id: 1, name: 'Sarah Chen', role: 'Senior React Developer', location: 'New York, NY',
    match: 94, source: 'LinkedIn', stage: 'Shortlisted', email: 'sarah@example.com',
    phone: '+1 (415) 555-0142', rank: 2,
    skills: ['React', 'TypeScript', 'Node.js'],
    strengths: ['Ex-Meta engineer with deep TypeScript expertise', 'Strong system design skills', 'Excellent cultural fit'],
    workHistory: [
      { title: 'Senior Frontend Engineer', company: 'Meta', duration: '2021 – 2025' },
      { title: 'Software Engineer', company: 'Stripe', duration: '2018 – 2021' },
    ],
    aiNote: 'Strong TypeScript background, ex-Meta engineer. Excellent cultural fit.',
    highIntent: true, verified: true,
    conversationStarters: [
      'Ask about her work on the React performance project at Meta — she reduced TTI by 40%.',
      'She recently wrote a blog post on TypeScript generics — great conversation opener.',
      'She follows your CEO on LinkedIn — high brand affinity.',
    ],
  },
  {
    id: 2, name: 'James Park', role: 'Senior React Developer', location: 'Remote',
    match: 88, source: 'GitHub', stage: 'Interview', email: 'james@example.com',
    phone: '+1 (206) 555-0198', rank: 4,
    skills: ['React', 'Go', 'AWS'],
    strengths: ['Active open-source contributor', 'Fast problem solver', 'Full-stack depth across React and Go'],
    workHistory: [
      { title: 'Full Stack Engineer', company: 'Datadog', duration: '2020 – 2025' },
      { title: 'Software Engineer', company: 'Zendesk', duration: '2017 – 2020' },
    ],
    aiNote: 'Open-source contributor, fast learner. Technical depth is exceptional.',
    highIntent: false, verified: true,
    conversationStarters: [
      'His open-source repo "react-perf-hooks" has 1.2k stars — ask what motivated it.',
      'He contributes to the Go standard library — shows breadth beyond frontend.',
      'Mention your remote-first culture; he has "remote only" on his profile.',
    ],
  },
  {
    id: 3, name: 'Priya Nair', role: 'Product Manager', location: 'Chicago, IL',
    match: 92, source: 'LinkedIn', stage: 'Shortlisted', email: 'priya@example.com',
    phone: '+1 (312) 555-0176', rank: 3,
    skills: ['Agile', 'B2B SaaS', 'SQL'],
    strengths: ['Built a 0-to-1 product at a fintech startup', 'Strong analytical mindset', 'Mission-driven and data-informed'],
    workHistory: [
      { title: 'Senior Product Manager', company: 'Brex', duration: '2021 – 2025' },
      { title: 'Product Manager', company: 'Affirm', duration: '2018 – 2021' },
    ],
    aiNote: 'Built 0-to-1 product at fintech startup. Strong analytical skills.',
    highIntent: true, verified: false,
    conversationStarters: [
      'She launched a payments product used by 50k SMBs — directly relevant to your space.',
      'She mentioned "looking for mission-driven work" in a recent post — lean into your vision.',
      'She went to U of Chicago Booth — there may be alumni in your network to reference.',
    ],
  },
  {
    id: 4, name: 'Marcus Johnson', role: 'UX Designer', location: 'Austin, TX',
    match: 81, source: 'Dribbble', stage: 'Screening', email: 'marcus@example.com',
    phone: '+1 (512) 555-0113', rank: 6,
    skills: ['Figma', 'User Research', 'Prototyping'],
    strengths: ['Strong systems thinking in portfolio work', 'Mobile-first design approach', 'Experienced running usability tests'],
    workHistory: [
      { title: 'Product Designer', company: 'Squarespace', duration: '2022 – 2025' },
      { title: 'UX Designer', company: 'Mailchimp', duration: '2019 – 2022' },
    ],
    aiNote: 'Portfolio shows strong systems thinking. Mobile-first approach.',
    highIntent: false, verified: false,
    conversationStarters: [
      'His Dribbble case study on "Redesigning checkout flow" shows direct SaaS relevance.',
      'Ask about his experience conducting usability tests with 50+ participants.',
      'He listed "design leadership" as a career goal — discuss growth path early.',
    ],
  },
  {
    id: 5, name: 'Elena Vasquez', role: 'Data Analyst', location: 'Remote',
    match: 96, source: 'Indeed', stage: 'Hired', email: 'elena@example.com',
    phone: '+1 (773) 555-0164', rank: 1,
    skills: ['Python', 'SQL', 'Tableau'],
    strengths: ['5 years of SaaS metrics experience', 'Built a churn model that saved $400k ARR', 'Excellent culture add'],
    workHistory: [
      { title: 'Senior Data Analyst', company: 'HubSpot', duration: '2020 – 2025' },
      { title: 'Data Analyst', company: 'Wayfair', duration: '2017 – 2020' },
    ],
    aiNote: 'Perfect match — 5yrs experience, domain knowledge in SaaS metrics.',
    highIntent: true, verified: true,
    conversationStarters: [
      'She built a churn prediction model that saved her last company $400k ARR.',
      'Ask about her experience with dbt — it shows up in her GitHub commits.',
      'She applied within 4 hours of posting — very high intent signal.',
    ],
  },
  {
    id: 6, name: 'Tom Richards', role: 'Senior React Developer', location: 'San Francisco, CA',
    match: 79, source: 'LinkedIn', stage: 'Applied', email: 'tom@example.com',
    phone: '+1 (628) 555-0187', rank: 7,
    skills: ['React', 'Vue', 'CSS'],
    strengths: ['Exceptional CSS and animation work', '2 years contributing to Vue core', 'Strong frontend fundamentals'],
    workHistory: [
      { title: 'Frontend Developer', company: 'Webflow', duration: '2021 – 2025' },
      { title: 'Frontend Developer', company: 'Squarespace', duration: '2019 – 2021' },
    ],
    aiNote: 'Strong frontend skills but limited backend experience.',
    highIntent: false, verified: false,
    conversationStarters: [
      'His CSS animations work is exceptional — if UI polish matters, worth discussing.',
      'He contributed to Vue core for 2 years — deep framework knowledge.',
      'He viewed your job post 3 times — mild interest signal.',
    ],
  },
  {
    id: 7, name: 'Aisha Mohammed', role: 'Customer Success Manager', location: 'Remote',
    match: 85, source: 'LinkedIn', stage: 'Sourced', email: 'aisha@example.com',
    phone: '+1 (469) 555-0129', rank: 5,
    skills: ['SaaS', 'Salesforce', 'Communication'],
    strengths: ['Reduced NRR churn from 8% to 3% in 18 months', 'Frequent conference speaker', 'Strong stakeholder relationships'],
    workHistory: [
      { title: 'Customer Success Manager', company: 'Gong', duration: '2021 – 2025' },
      { title: 'Account Manager', company: 'Yelp', duration: '2018 – 2021' },
    ],
    aiNote: 'Proven track record of reducing churn at Series B startup.',
    highIntent: false, verified: false,
    conversationStarters: [
      'She reduced NRR churn from 8% to 3% in 18 months — ask how she did it.',
      'She speaks at CS conferences — shows thought leadership and passion.',
      'Mutual connection: she knows your Head of Sales from a previous company.',
    ],
  },
  {
    id: 8, name: 'David Kim', role: 'Product Manager', location: 'Chicago, IL',
    match: 77, source: 'Referral', stage: 'Screening', email: 'david@example.com',
    phone: '+1 (773) 555-0155', rank: 8,
    skills: ['Product Strategy', 'Analytics', 'Roadmap'],
    strengths: ['Shipped a feature used by 200k DAU', 'Solid PM fundamentals', 'Warm internal referral'],
    workHistory: [
      { title: 'Product Manager', company: 'Grubhub', duration: '2022 – 2025' },
      { title: 'Associate Product Manager', company: 'SpotHero', duration: '2020 – 2022' },
    ],
    aiNote: 'Internal referral. Solid PM fundamentals, less enterprise experience.',
    highIntent: true, verified: false,
    conversationStarters: [
      'He was referred by your VP of Engineering — warm intro already established.',
      'He built a feature used by 200k DAU — ask about his decision framework.',
      'Highlight your stage (Series A) — he specifically mentioned wanting early-stage.',
    ],
  },
]
