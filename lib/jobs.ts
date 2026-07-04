export interface Job {
  id: number
  title: string
  dept: string
  type: string
  location: string
  salary: string
  posted: string
  candidates: number
  stage: string
  status: string
  description: string
  mustHaves: string[]
  // LinkedIn HA: AI screening questions per role
  screeningQuestions: string[]
  // LinkedIn HA: talent pool size signal
  talentPoolSize: string
  competitionLevel: 'Low' | 'Medium' | 'High'
}

export const jobs: Job[] = [
  {
    id: 1,
    title: 'Senior React Developer',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Remote',
    salary: '$120k – $160k',
    posted: '3 days ago',
    candidates: 18,
    stage: 'Screening',
    status: 'Active',
    description: 'Build and maintain high-performance web applications using React and TypeScript.',
    mustHaves: ['5+ years React', 'TypeScript', 'Node.js'],
    screeningQuestions: [
      'Describe a performance bottleneck you identified and fixed in a React app.',
      'How do you manage complex state in a large-scale application?',
      'Walk me through your TypeScript best practices for a team project.',
    ],
    talentPoolSize: '8,400+',
    competitionLevel: 'High',
  },
  {
    id: 2,
    title: 'Product Manager',
    dept: 'Product',
    type: 'Full-time',
    location: 'Hybrid — Chicago',
    salary: '$100k – $130k',
    posted: '5 days ago',
    candidates: 12,
    stage: 'Interviews',
    status: 'Active',
    description: 'Lead product roadmap and work cross-functionally with design and engineering.',
    mustHaves: ['3+ years PM', 'B2B SaaS', 'Agile'],
    screeningQuestions: [
      'Tell me about a product you launched from 0 to 1. What was your process?',
      'How do you prioritize features when engineering capacity is limited?',
      'Describe a time you used data to change a product direction.',
    ],
    talentPoolSize: '5,200+',
    competitionLevel: 'Medium',
  },
  {
    id: 3,
    title: 'UX Designer',
    dept: 'Design',
    type: 'Full-time',
    location: 'On-site — Chicago',
    salary: '$85k – $110k',
    posted: '1 week ago',
    candidates: 9,
    stage: 'Shortlisted',
    status: 'Active',
    description: 'Design intuitive user experiences for our SaaS platform.',
    mustHaves: ['Figma', 'User Research', 'Design Systems'],
    screeningQuestions: [
      'Walk me through your process for a recent design system you built or contributed to.',
      'How do you incorporate user research into your design decisions?',
      'Describe a time when engineering constraints changed your design approach.',
    ],
    talentPoolSize: '3,100+',
    competitionLevel: 'High',
  },
  {
    id: 4,
    title: 'Data Analyst',
    dept: 'Analytics',
    type: 'Full-time',
    location: 'Remote',
    salary: '$75k – $95k',
    posted: '2 weeks ago',
    candidates: 6,
    stage: 'Offer',
    status: 'Active',
    description: 'Analyze business data and surface insights to drive decision-making.',
    mustHaves: ['SQL', 'Python', 'Tableau'],
    screeningQuestions: [
      'How do you approach a new dataset when exploring it for the first time?',
      'Describe a dashboard or report you built that changed a business decision.',
      'How do you handle missing or inconsistent data in a production pipeline?',
    ],
    talentPoolSize: '6,700+',
    competitionLevel: 'Medium',
  },
  {
    id: 5,
    title: 'Customer Success Manager',
    dept: 'Customer Success',
    type: 'Full-time',
    location: 'Remote',
    salary: '$70k – $90k',
    posted: '3 weeks ago',
    candidates: 3,
    stage: 'Sourcing',
    status: 'Active',
    description: 'Own customer relationships and drive retention and expansion.',
    mustHaves: ['SaaS experience', 'CRM tools', 'Communication'],
    screeningQuestions: [
      'How do you identify an at-risk customer before they churn?',
      'Describe your approach to running a quarterly business review.',
      'Give an example of turning a detractor into a promoter.',
    ],
    talentPoolSize: '4,500+',
    competitionLevel: 'Low',
  },
  {
    id: 6,
    title: 'Backend Engineer (Go)',
    dept: 'Engineering',
    type: 'Contract',
    location: 'Remote',
    salary: '$80 – $120/hr',
    posted: '1 month ago',
    candidates: 22,
    stage: 'Hired',
    status: 'Closed',
    description: 'Build scalable backend services using Go and Kubernetes.',
    mustHaves: ['Go', 'Kubernetes', 'PostgreSQL'],
    screeningQuestions: [
      'Describe a microservice you architected in Go — what trade-offs did you make?',
      'How do you handle service discovery and load balancing in a Kubernetes cluster?',
      'What is your approach to database schema migrations in production?',
    ],
    talentPoolSize: '2,800+',
    competitionLevel: 'High',
  },
]

export const stageColors: Record<string, string> = {
  Sourcing: 'bg-slate-100 text-slate-600',
  Screening: 'bg-blue-100 text-blue-700',
  Interviews: 'bg-violet-100 text-violet-700',
  Shortlisted: 'bg-amber-100 text-amber-700',
  Offer: 'bg-orange-100 text-orange-700',
  Hired: 'bg-emerald-100 text-emerald-700',
}

export const competitionColor: Record<string, string> = {
  Low: 'text-emerald-600 bg-emerald-50',
  Medium: 'text-amber-600 bg-amber-50',
  High: 'text-red-600 bg-red-50',
}
