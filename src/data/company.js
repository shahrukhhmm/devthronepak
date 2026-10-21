import { 
  Building2, 
  Lightbulb, 
  ShieldCheck, 
  Zap, 
  Rocket, 
  Users, 
  Target, 
  Award,
  Globe2,
  TrendingUp,
  BarChart3,
  CheckCircle2
} from 'lucide-react'

export const companyStats = [
  {
    number: '6+',
    label: 'Years in the Market',
    sub: 'Proven industry track record since 2020'
  },
  {
    number: '200+',
    label: 'Live Web Properties',
    sub: 'Multi-domain enterprise fleet orchestrated'
  },
  {
    number: '120+',
    label: 'Successful Deliveries',
    sub: 'SaaS, mobile apps, CRM, SEO & marketing systems'
  },
  {
    number: '99.9%',
    label: 'Uptime & Reliability',
    sub: 'Cloudflare WAF, AWS cloud & VPS clusters'
  }
]

export const companyValues = [
  {
    icon: Rocket,
    title: 'Velocity With Precision',
    description: 'We move fast without cutting architectural corners. Clean, maintainable, scale-ready code from day one.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation-First Mindset',
    description: 'Pioneering AI agents, RAG architectures, and modern web frameworks to keep our clients ahead of the curve.'
  },
  {
    icon: Target,
    title: 'Result & ROI Obsessed',
    description: 'Every line of code and marketing dollar is tied directly to measurable business KPIs and organic revenue growth.'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Resilience',
    description: 'Managing 200+ production domains has honed our discipline in high-availability, cybersecurity, and zero downtime.'
  }
]

export const workProcess = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    desc: 'Deep-dive into business requirements, technical scope, user journeys, database schemas, and growth metrics.'
  },
  {
    step: '02',
    title: 'Agile Engineering',
    desc: 'Sprint-based full-stack development, continuous integration, live milestone reviews, and automated testing.'
  },
  {
    step: '03',
    title: 'AI & Growth Integration',
    desc: 'Embedding technical SEO schemas, AI automations, payment gateways, and telemetry pipelines.'
  },
  {
    step: '04',
    title: 'Deployment & Fleet Scaling',
    desc: 'Hardened cloud rollout, Cloudflare caching, DNS routing, performance monitoring, and 24/7 post-launch support.'
  }
]

export const devthroneMilestones = [
  {
    id: 'dt-fleet-marketing',
    title: 'Multi-Domain Fleet Operations & Programmatic Marketing',
    period: '2024 – Present',
    scope: 'Enterprise Growth & Infrastructure Scale',
    highlights: [
      'Engineered and scaled an enterprise fleet of 200+ live web domains running on Laravel and cloud VPS clusters with 99.9% uptime.',
      'Designed and deployed an automated SEO Content Placement Dashboard for programmatic schema and keyword deployment across hundreds of active domains.',
      'Spearheaded omnichannel digital marketing campaigns (Google Ads, Meta Ads, programmatic retargeting) driving high-converting inbound revenue funnels.',
      'Integrated AI/LLM models, enterprise RAG knowledge engines, and automated n8n business pipelines for automated lead handling.'
    ],
    tags: ['200+ Live Sites', 'Digital Marketing', 'Technical SEO', 'AI & RAG', 'Cloudflare WAF', 'DevOps Automation']
  },
  {
    id: 'dt-saas-enterprise',
    title: 'Global SaaS Platforms, TravelTech & Financial Architectures',
    period: '2022 – 2024',
    scope: 'International Enterprise Delivery',
    highlights: [
      'Engineered enterprise travel platforms (Al Mulla Travels) integrating Travelport & TBO GDS multi-provider APIs and N-Genius payment gateways in Dubai, UAE.',
      'Delivered full-scale fintech systems, banking transaction gateways, and automated payment verification pipelines with bank-grade security.',
      'Built multi-tenant HRM, ERP, and custom CRM systems with granular role-based access control (RBAC) and real-time analytics.',
      'Developed real-time IoT hardware telemetry and device-tracking portals using Next.js, Apache Kafka streams, and MongoDB.'
    ],
    tags: ['TravelTech GDS', 'FinTech & Banking', 'Custom ERP/CRM', 'Apache Kafka', 'IoT Telemetry', 'Next.js & Laravel']
  },
  {
    id: 'dt-mobile-growth',
    title: 'Cross-Platform Mobile Apps & Full-Funnel Performance',
    period: '2020 – 2022',
    scope: 'Mobile Engineering & Conversion Optimization',
    highlights: [
      'Shipped cross-platform iOS & Android applications using Flutter and React Native with native hardware integration and push notification pipelines.',
      'Built custom e-commerce engines, ticketing portals (Meryal Waterpark), QR voucher turnstile integrations, and regional checkout gateways.',
      'Executed full-funnel digital marketing strategies: high-converting landing page creation, A/B split testing, and conversion rate optimization (CRO).',
      'Established DevThrone core engineering standards, automated CI/CD deployment routines, and continuous maintenance agreements.'
    ],
    tags: ['Flutter iOS/Android', 'E-Commerce Ticketing', 'Paid Search / CRO', 'REST & GraphQL', 'MySQL / Redis']
  }
]
