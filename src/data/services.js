import { 
  Globe, 
  Smartphone, 
  Search, 
  TrendingUp, 
  Cpu, 
  Cloud, 
  Layers, 
  ShieldCheck 
} from 'lucide-react'

export const services = [
  {
    id: 'web-development',
    icon: Globe,
    title: 'Custom Web & SaaS Engineering',
    tagline: 'High-scale web platforms engineered for speed, security, and conversion.',
    description: 'We architect and build enterprise-grade web applications, bespoke SaaS platforms, multi-tenant portals, and dynamic web ecosystems using modern stacks like Laravel, React, Next.js, and Node.js.',
    deliverables: [
      'Full-Stack Web & SaaS Applications',
      'Laravel & Node.js Scalable Backends',
      'Interactive React & Next.js Frontends',
      'Custom ERP, CRM & Business Portals',
      'High-throughput REST & GraphQL APIs'
    ],
    badge: 'Core Expertise'
  },
  {
    id: 'mobile-app-development',
    icon: Smartphone,
    title: 'Mobile App Development',
    tagline: 'Native and cross-platform mobile experiences that users love.',
    description: 'From rapid prototyping to App Store & Google Play release, we build smooth, feature-rich iOS and Android applications utilizing Flutter and React Native with native device performance.',
    deliverables: [
      'Cross-Platform iOS & Android Apps (Flutter)',
      'Real-time GPS, Telemetry & Push Alerts',
      'In-App Purchases & Multi-Gateway Checkouts',
      'Offline-first Caching & Sync',
      'Store Deployment & Ongoing Maintenance'
    ],
    badge: 'iOS & Android'
  },
  {
    id: 'seo-organic-growth',
    icon: Search,
    title: 'Technical SEO & Search Dominance',
    tagline: 'Rank higher, outpace competitors, and capture high-intent organic traffic.',
    description: 'Comprehensive technical audits, schema markup implementation, multi-domain SEO dashboards, Core Web Vitals optimization, and keyword targeting engineered to dominate search rankings.',
    deliverables: [
      'Technical SEO Audits & Speed Optimization',
      'Multi-Domain Fleet SEO Placement',
      'Programmatic Schema & Rich Snippets',
      'Competitor Keyword Gap Analysis',
      'Continuous Ranking Tracking & Analytics'
    ],
    badge: 'Rank #1'
  },
  {
    id: 'digital-marketing',
    icon: TrendingUp,
    title: 'Growth Marketing & Paid Performance',
    tagline: 'Data-driven marketing campaigns maximizing client ROI and brand footprint.',
    description: 'We orchestrate omnichannel digital marketing funnels across Google Ads, Meta, LinkedIn, and programmatic networks, combining precision creative with conversion rate optimization (CRO).',
    deliverables: [
      'PPC Advertising (Google Ads, Meta Ads)',
      'High-Converting Landing Pages & CRO',
      'Brand Identity, Messaging & Social Media',
      'Lead Generation & Sales Funnels',
      'Transparent ROI & Conversion Attribution'
    ],
    badge: 'ROI Focused'
  },
  {
    id: 'ai-automation',
    icon: Cpu,
    title: 'AI Solutions & RAG Integrations',
    tagline: 'Supercharge workflows with intelligent agents and custom AI models.',
    description: 'We empower modern enterprises with cutting-edge Artificial Intelligence: Retrieval-Augmented Generation (RAG), custom LLM fine-tuning, autonomous agents, and n8n workflow automations.',
    deliverables: [
      'RAG Knowledge Bases & Enterprise Search',
      'Custom LLM Agents (OpenAI, Claude, Llama)',
      'Automated Workflow Pipelines (n8n / Python)',
      'Intelligent Chatbots & Customer Service AI',
      'Computer Vision & Telemetry Analytics'
    ],
    badge: 'Next-Gen AI'
  },
  {
    id: 'cloud-devops',
    icon: Cloud,
    title: 'Cloud DevOps & Fleet Infrastructure',
    tagline: 'Zero-downtime reliability powering 200+ mission-critical domains.',
    description: 'Battle-tested cloud infrastructure engineering across AWS, VPS clusters, Docker containers, Cloudflare edge caching, SSL automation, and enterprise security firewalls.',
    deliverables: [
      'AWS Cloud Architecture (EC2, S3, RDS, Lambda)',
      'Multi-Domain Fleet Management (200+ Live Sites)',
      'Cloudflare Edge Caching & WAF Protection',
      'Automated CI/CD Pipelines & Containerization',
      '24/7 Server Health Monitoring & Auto-healing'
    ],
    badge: '200+ Domains'
  }
]
