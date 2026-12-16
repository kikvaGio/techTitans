/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PartnerEntry, ServiceItem, StatItem, WhyUsItem, WorkStep } from '../types';

export const STATS_DATA: StatItem[] = [
  {
    id: 'monthly-users',
    value: '2M+',
    label: {
      ka: 'ყოველთვიური მომხმარებელი ჩვენი გუნდის მიერ შექმნილ პროდუქტებში',
      en: 'monthly users on products our team delivered',
    },
    highlight: {
      ka: 'მასშტაბი და სტაბილურობა',
      en: 'High Scale & Reliability',
    },
  },
  {
    id: 'large-products',
    value: '13',
    label: {
      ka: 'მსხვილი ციფრული პროდუქტი წარმატებით დანერგილი',
      en: 'large digital products successfully deployed',
    },
    highlight: {
      ka: 'სრული სასიცოცხლო ციკლი',
      en: 'Full Lifecycle Delivery',
    },
  },
  {
    id: 'features-shipped',
    value: '50+',
    label: {
      ka: 'გაშვებული ფუნქციონალი, მათ შორის AI-ზე დაფუძნებული გადაწყვეტილებები',
      en: 'features shipped including AI-driven systems',
    },
    highlight: {
      ka: 'ინოვაცია & AI',
      en: 'Production-ready AI',
    },
  },
  {
    id: 'team-leadership',
    value: '4+',
    label: {
      ka: 'წელი 20+ დეველოპერიანი საინჟინრო გუნდების ხელმძღვანელობა',
      en: 'years leading high-velocity teams of 20+ developers',
    },
    highlight: {
      ka: 'ლიდერობის გამოცდილება',
      en: 'Engineering Leadership',
    },
  },
];

export const PARTNERS_DATA: PartnerEntry[] = [
  {
    id: 'roamingo',
    name: 'Roamingo.com',
    type: 'product',
    url: 'https://roamingo.com/ka/',
    domain: 'roamingo.com',
    accent: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'domenebi',
    name: 'Domenebi.ge',
    type: 'product',
    url: 'https://domenebi.ge/',
    domain: 'domenebi.ge',
    accent: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 'ss-ge',
    name: 'SS.ge',
    type: 'product',
    url: 'https://home.ss.ge/ka/udzravi-qoneba',
    domain: 'home.ss.ge',
    accent: 'from-purple-500/20 to-indigo-500/20',
  },
  {
    id: 'gsn',
    name: 'GSN – Georgian Service Network',
    type: 'company',
    url: 'https://www.gsn.ge/',
    domain: 'www.gsn.ge',
    accent: 'from-rose-500/20 to-pink-500/20',
  },
  {
    id: 'ardi-ge',
    name: 'ARDI.ge',
    type: 'product',
    url: 'https://ardi.ge/ge',
    domain: 'ardi.ge',
    accent: 'from-sky-500/20 to-blue-500/20',
  },
  {
    id: 'goodwill',
    name: 'Goodwill',
    type: 'company',
    url: 'https://goodwill.ge/',
    domain: 'goodwill.ge',
    accent: 'from-green-500/20 to-emerald-500/20',
  },
  {
    id: 'zoomer',
    name: 'Zoommer',
    type: 'company',
    url: 'https://zoommer.ge/',
    domain: 'zoommer.ge',
    accent: 'from-orange-500/20 to-amber-500/20',
  },
  {
    id: 'elit-electronics',
    name: 'Elit Electronics',
    type: 'company',
    url: 'https://ee.ge/',
    domain: 'ee.ge',
    accent: 'from-red-500/20 to-rose-500/20',
  },
  {
    id: 'alta-okey',
    name: 'Alta',
    type: 'company',
    url: 'https://alta.ge/',
    domain: 'alta.ge',
    accent: 'from-blue-500/20 to-slate-500/20',
  },
];

export const INHOUSE_PROJECTS_DATA: PartnerEntry[] = [
  {
    id: 'cloudent',
    name: 'Cloudent.ge',
    type: 'inhouse',
    url: 'https://cloudent.ge/',
    domain: 'cloudent.ge',
    accent: 'from-cyan-500 to-blue-600',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'apps',
    title: {
      ka: 'ვებ და მობილური აპლიკაციები',
      en: 'Web & Mobile Applications',
    },
    shortDescription: {
      ka: 'მორგებული, მაღალმასშტაბიანი iOS, Android და ვებ გადაწყვეტილებები, შექმნილი მილიონობით მომხმარებლისთვის.',
      en: 'Custom, high-throughput iOS, Android, and web systems engineered to handle millions of active users seamlessly.',
    },
    fullDescription: {
      ka: 'ჩვენ ვაპროექტებთ და ვავითარებთ თანამედროვე ციფრულ პლატფორმებს, რომლებიც გამოირჩევა სისწრაფით, ინტუიციური UX დიზაინით და საიმედო არქიტექტურით. ჩვენი კოდი გამართულია მაღალი დატვირთვისა და სწრაფი ზრდისთვის.',
      en: 'We architect and build state-of-the-art digital platforms recognized for their performance, intuitive user experience, and bulletproof reliability under heavy traffic.',
    },
    deliverables: {
      ka: [
        'Native & Cross-Platform მობილური აპლიკაციები (iOS / Android)',
        'რეაქტიული Single Page & Server-Rendered ვებ პორტალები',
        'მაღალი დატვირთვის REST & GraphQL API მიკროსერვისები',
        'მომხმარებელთა და გადახდების უსაფრთხო სისტემები',
      ],
      en: [
        'Native & Cross-platform mobile apps (iOS & Android)',
        'Reactive Single Page & Server-Rendered web portals',
        'High-throughput REST & GraphQL microservices',
        'Secure multi-tier auth & payment integration',
      ],
    },
    realWorldExamples: {
      ka: [
        'ფინტექ & სადაზღვევო პორტალები მყისიერი ანგარიშსწორებით',
        'ქვეყნის წამყვანი უძრავი ქონებისა და ვაკანსიების აპლიკაციები',
      ],
      en: [
        'Fintech and insurance self-service mobile platforms',
        'Top regional real estate and employment marketplaces',
      ],
    },
    techStack: ['React', 'Next.js', 'React Native', 'Flutter', 'Node.js', 'Go', 'PostgreSQL'],
    iconName: 'Smartphone',
  },
  {
    id: 'ai-solutions',
    title: {
      ka: 'AI გადაწყვეტილებები',
      en: 'AI Solutions & Machine Learning',
    },
    shortDescription: {
      ka: 'ინტელექტუალური ასისტენტები, მონაცემთა ამოცნობა და პროგნოზირების ალგორითმები რეალური ბიზნეს შედეგისთვის.',
      en: 'Practical enterprise AI models, intelligent automation agents, and predictive algorithms tied to tangible ROI.',
    },
    fullDescription: {
      ka: 'ხელოვნური ინტელექტი არ უნდა იყოს მხოლოდ ტრენდი — ის უნდა ზოგავდეს დროს და ზრდიდეს შემოსავალს. ჩვენ ვნერგავთ AI გადაწყვეტილებებს, რომლებიც ავტომატურად ამუშავებენ დოკუმენტებს, აანალიზებენ კლიენტთა მოთხოვნებს და აუმჯობესებენ გადაწყვეტილების მიღებას.',
      en: 'AI must drive measurable business results. We implement applied AI engines that automatically process unstructured documents, synthesize customer requests, and power automated decision engines.',
    },
    deliverables: {
      ka: [
        'LLM & Generative AI აგენტები კომპანიის შიდა ბაზებზე',
        'დოკუმენტების ავტომატური OCR და მონაცემთა ექსტრაქცია',
        'ჭკვიანი რეკომენდაციებისა და პერსონალიზაციის სისტემები',
        'მომხმარებელთა მომსახურების ავტონომიური AI ასისტენტები',
      ],
      en: [
        'Internal knowledge-base LLM & Generative AI agents',
        'Document OCR & automated structured extraction',
        'Smart personalization and recommendation engines',
        '24/7 intelligent customer-facing support copilots',
      ],
    },
    realWorldExamples: {
      ka: [
        'სადაზღვევო შემთხვევების ავტომატური ანალიზი AI-ით',
        'ელ-კომერციის პროდუქტების დინამიური რეკომენდატორი',
      ],
      en: [
        'Automated insurance claim intake and triage via AI',
        'Dynamic e-commerce product search and recommendation system',
      ],
    },
    techStack: ['Python', 'Gemini API', 'LangChain', 'FastAPI', 'PyTorch', 'Vector DBs'],
    iconName: 'Cpu',
  },
  {
    id: 'automation',
    title: {
      ka: 'პროცესების ავტომატიზაცია',
      en: 'Process Automation',
    },
    shortDescription: {
      ka: 'რუტინული ოპერაციების, ბილინგისა და შიდა სამუშაო პროცესების ავტომატიზაცია შეცდომების გარეშე.',
      en: 'Streamlining manual workflows, billing pipelines, and internal company operations to zero friction.',
    },
    fullDescription: {
      ka: 'ვაკავშირებთ თქვენს CRM, ERP, საბანკო და საოპერაციო სისტემებს ერთიან გამართულ ეკოსისტემაში. შედეგად, თქვენი გუნდი ათავისუფლებს ასობით საათს ყოველთვიურად და გამორიცხავს ადამიანურ შეცდომებს.',
      en: 'We unify disparate CRMs, billing systems, banks, and operational tools into an automated pipeline, saving teams hundreds of hours each month and preventing costly operational errors.',
    },
    deliverables: {
      ka: [
        'საბანკო გადახდებისა და ფისკალური სერვისების ინტეგრაცია (GSN, TBC, BOG)',
        'CRM, ERP და სასაწყობე სისტემების ორმხრივი სინქრონიზაცია',
        'ავტომატური ინვოისირება და ბუღალტრული ანგარიშგება',
        'მომხმარებელთა შეტყობინებების (SMS, Email, Push) ავტო-პილოტი',
      ],
      en: [
        'Payment gateway & fiscal register automation (GSN, TBC, BOG)',
        'Bi-directional synchronization between CRM, ERP, and inventory',
        'Automated invoicing and reconciliation triggers',
        'Automated multi-channel notification dispatchers',
      ],
    },
    realWorldExamples: {
      ka: [
        'საცალო ქსელების საწყობისა და ფისკალური აპარატების ავტომატიზაცია',
        'გამოწერების (Subscription) ავტომატური ბილინგი და განახლება',
      ],
      en: [
        'Retail inventory sync across physical stores and web store',
        'Recurring subscription billing with automated fallback retries',
      ],
    },
    techStack: ['Node.js', 'Python', 'Redis', 'Kafka / RabbitMQ', 'Docker', 'REST Webhooks'],
    iconName: 'Zap',
  },
  {
    id: 'digitalization',
    title: {
      ka: 'გაციფრულების სტრატეგია',
      en: 'Digitalization Strategy',
    },
    shortDescription: {
      ka: 'ტექნოლოგიური აუდიტი, არქიტექტურული გეგმა და სწორი ინსტრუმენტების შერჩევა მდგრადი ზრდისთვის.',
      en: 'Technology audit, system architecture roadmaps, and optimal tool selection for long-term scalable growth.',
    },
    fullDescription: {
      ka: 'არასწორად შერჩეული ტექნოლოგია ძვირი ჯდება. ჩვენ ვეხმარებით მენეჯმენტს სწორი გადაწყვეტილებების მიღებაში — სისტემების აუდიტიდან დაწყებული, სრული ტექნოლოგიური საგზაო რუკის შედგენით დამთავრებული.',
      en: 'Poor technical choices accumulate costly tech debt. We guide C-level decision-makers with unbiased architectural audits, vendor assessments, and measurable modernization blueprints.',
    },
    deliverables: {
      ka: [
        'არსებული IT ინფრასტრუქტურის და კოდის აუდიტი',
        'საინჟინრო მეთოდოლოგიების დანერგვა (Agile, Waterfall, Hybrid მიდგომები)',
        'მასშტაბირებადი ღრუბლოვანი (Cloud) არქიტექტურის დიზაინი',
        'ტექნოლოგიური ბიუჯეტისა და გუნდის რესურსების ოპტიმიზაცია',
        'მონაცემთა ანალიტიკის (BI) და KPI რეპორტინგის დანერგვა',
      ],
      en: [
        'Legacy IT infrastructure, security, and codebase audit',
        'Methodology alignment (Agile / Scrum, Waterfall, Hybrid models)',
        'Cloud-native architecture blueprints (AWS / GCP / Azure)',
        'Engineering budget planning and vendor ROI assessment',
        'Data analytics (BI) and executive executive KPI dashboards',
      ],
    },
    realWorldExamples: {
      ka: [
        'ტრადიციული სერვის-ბიზნესის სრული ციფრული ტრანსფორმაცია',
        'მონოლითური სისტემიდან მიკროსერვისულ ღრუბლოვან არქიტექტურაზე გადასვლა',
      ],
      en: [
        'End-to-end digital transformation for physical service provider',
        'Migration plan from legacy monolith to cloud microservices',
      ],
    },
    techStack: ['Cloud Architecture', 'GCP', 'AWS', 'Kubernetes', 'Power BI', 'Looker Studio'],
    iconName: 'TrendingUp',
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    stepNumber: '01',
    title: {
      ka: 'კვლევა და ანალიზი (Discover)',
      en: 'Discover',
    },
    description: {
      ka: 'ჩავუღრმავდებით თქვენს ბიზნეს პროცესებს, ამოცანებსა და მომხმარებელთა რეალურ საჭიროებებს.',
      en: 'We dissect your business operations, bottlenecks, and user requirements before writing code.',
    },
    details: {
      ka: 'ვადგენთ ტექნიკურ დავალებას, განვსაზღვრავთ ROI-ს და ვაყალიბებთ წარმატების გაზომვად კრიტერიუმებს.',
      en: 'We define the technical scope, forecast ROI, and establish explicit measurable KPIs.',
    },
  },
  {
    stepNumber: '02',
    title: {
      ka: 'არქიტექტურა და დაგეგმვა (Define)',
      en: 'Define',
    },
    description: {
      ka: 'ვქმნით სისტემის არქიტექტურას, ინტერფეისის პროტოტიპებს და მკაფიო საგზაო რუკას.',
      en: 'We blueprint the system architecture, design UI/UX prototypes, and set firm milestone timelines.',
    },
    details: {
      ka: 'გაქვთ ზუსტი წარმოდგენა ბიუჯეტზე, ვადებსა და მომავალი პროდუქტის თითოეულ ეკრანზე.',
      en: 'You get full transparency over milestones, cost breakdown, and clickable interactive prototypes.',
    },
  },
  {
    stepNumber: '03',
    title: {
      ka: 'შექმნა და ტესტირება (Build)',
      en: 'Build',
    },
    description: {
      ka: 'ვწერთ სუფთა, დოკუმენტირებულ კოდს ორკვირიანი სპრინტებით და მუდმივი დემონსტრაციით.',
      en: 'We engineer robust, documented software in two-week agile sprints with continuous live demos.',
    },
    details: {
      ka: 'ავტომატური ტესტები, კოდის რევიუ და უსაფრთხოების შემოწმება ყოველ ეტაპზე.',
      en: 'Automated test pipelines, code reviews, and penetration testing at every release increment.',
    },
  },
  {
    stepNumber: '04',
    title: {
      ka: 'გაშვება და მასშტაბირება (Grow)',
      en: 'Grow',
    },
    description: {
      ka: 'გავუშვებთ პროდუქტს წარმოებაში, ვაკვირდებით მეტრიკებს და უზრუნველვყოფთ მის ზრდას.',
      en: 'We deploy to production, monitor live analytics, and scale infrastructure as demand climbs.',
    },
    details: {
      ka: '24/7 ტექნიკური მხარდაჭერა, მონიტორინგი და ახალი ფუნქციონალის უწყვეტი მიწოდება.',
      en: 'Continuous uptime monitoring, SLA guarantees, and data-driven feature iteration.',
    },
  },
];

export const INDUSTRIES_DATA = {
  industries: [
    { id: 'real-estate', ka: 'უძრავი ქონება', en: 'Real Estate' },
    { id: 'jobs', ka: 'დასაქმება & HR', en: 'Jobs & Recruiting' },
    { id: 'marketplaces', ka: 'მარკეტპლეისები', en: 'Marketplaces' },
    { id: 'automotive', ka: 'ავტოინდუსტრია', en: 'Automotive' },
    { id: 'services', ka: 'სერვისები & რითეილი', en: 'Services & Retail' },
    { id: 'finance', ka: 'ფინანსები & ფინტექი', en: 'Finance & Fintech' },
    { id: 'insurance', ka: 'დაზღვევა', en: 'Insurance' },
  ],
  experienceParagraph: {
    ka: 'ჩვენს გუნდს აქვს მრავალწლიანი გამოცდილება ქვეყნის წამყვან ინდუსტრიებში კრიტიკული სისტემების შექმნაში. ჩვენ განვახორციელეთ რთული საბანკო და საგადახდო სისტემების ინტეგრაციები და გავზარდეთ პროდუქტების აუდიტორია დღეში 40,000 მომხმარებლიდან 2 მილიონზე მეტ ყოველთვიურ აქტიურ მომხმარებლამდე.',
    en: 'Our engineering team brings deep battle-tested experience building mission-critical platforms across key national industries. We have integrated complex enterprise payment gateways and scaled consumer products from 40,000 daily users to over 2,000,000 monthly active users without downtime.',
  },
  methodsAndTools: [
    'Agile (Scrum / Kanban)',
    'Waterfall',
    'Hybrid Delivery',
    'Jira',
    'Confluence',
    'ClickUp',
    'Google Analytics',
    'Looker Studio',
    'Power BI',
    'Python',
  ],
};

export const WHY_US_DATA: WhyUsItem[] = [
  {
    id: 'business-first',
    title: {
      ka: 'ბიზნესზე ორიენტირებული',
      en: 'Business First',
    },
    description: {
      ka: 'ჩვენთვის მთავარია თქვენი ბიზნესის შემოსავალი და ეფექტურობა, და არა მხოლოდ კოდის წერა ტექნოლოგიის გულისთვის.',
      en: 'We prioritize your business revenue, margin expansion, and real operational efficiency over technology for its own sake.',
    },
    iconName: 'Target',
  },
  {
    id: 'transparent-delivery',
    title: {
      ka: 'გამჭვირვალე პროცესი',
      en: 'Transparent Delivery',
    },
    description: {
      ka: 'არანაირი "შავი ყუთი". თქვენ ყოველთვის ხედავთ რეალურ პროგრესს, სამუშაო დაფებსა და სატესტო ვერსიებს ყოველ ორ კვირაში.',
      en: 'No black box. You retain 100% visibility with live task boards, weekly sprint demos, and direct access to leads.',
    },
    iconName: 'Eye',
  },
  {
    id: 'built-to-scale',
    title: {
      ka: 'მასშტაბირებადი არქიტექტურა',
      en: 'Built to Scale',
    },
    description: {
      ka: 'ვქმნით სისტემებს, რომლებიც უპრობლემოდ უძლებენ მილიონობით მოთხოვნას და მზადაა თქვენი კომპანიის გლობალური ზრდისთვის.',
      en: 'Architected to absorb sudden traffic spikes, high concurrent transactions, and multi-market international expansion.',
    },
    iconName: 'Layers',
  },
  {
    id: 'in-your-language',
    title: {
      ka: 'თქვენს ენაზე',
      en: 'In Your Language',
    },
    description: {
      ka: 'ვსაუბრობთ და ვმუშაობთ ქართულ, ინგლისურ და რუსულ ენებზე. რთულ ტექნიკურ საკითხებს ვხსნით მარტივად და გასაგებად.',
      en: 'Fluent communication in Georgian, English, and Russian. We translate complex engineering trade-offs into straightforward executive terms.',
    },
    iconName: 'MessageSquare',
  },
];

export const UI_TRANSLATIONS = {
  header: {
    startProject: {
      ka: 'პროექტის დაწყება',
      en: 'Start a project',
    },
    nav: {
      services: { ka: 'სერვისები', en: 'Services' },
      process: { ka: 'პროცესი', en: 'How we work' },
      experience: { ka: 'გამოცდილება', en: 'Experience' },
      whyUs: { ka: 'რატომ ჩვენ', en: 'Why Tech Titans' },
      contact: { ka: 'კონტაქტი', en: 'Contact' },
    },
    brandSub: {
      ka: 'საინჟინრო და AI სტუდია',
      en: 'Software & AI Studio',
    },
  },
  hero: {
    badge: {
      ka: 'ციფრული ინჟინერია & AI',
      en: 'Digital Engineering & AI',
    },
    headline: {
      ka: 'ჩვენ ვაციფრულებთ თქვენს კომპანიას',
      en: 'We turn your business processes into software that works.',
    },
    subheadline: {
      ka: 'მობილური და ვებ აპლიკაციები, პრაქტიკული AI გადაწყვეტილებები, პროცესების ავტომატიზაცია და გაციფრულების სტრატეგია კომპანიებისთვის, რომლებსაც შედეგი სურთ.',
      en: 'Mobile and web applications, applied AI solutions, process automation, and digitalization strategy for companies that demand measurable outcomes.',
    },
    ctaPrimary: {
      ka: 'უფასო კონსულტაცია',
      en: 'Free consultation',
    },
    ctaSecondary: {
      ka: 'ჩვენი გამოცდილება',
      en: 'View our track record',
    },
    proofTrust: {
      ka: 'ენდობიან წამყვანი ქართული და საერთაშორისო ბრენდები',
      en: 'Trusted by leading Georgian and international brands',
    },
  },
  statsStrip: {
    title: {
      ka: 'ციფრები, რომლებიც ადასტურებს ჩვენს გამოცდილებას',
      en: 'Numbers that substantiate our track record',
    },
  },
  carousel: {
    title: {
      ka: 'კომპანიები და პროდუქტები, რომლებთანაც ჩვენს გუნდს უმუშავია',
      en: 'Companies and products our team has worked with',
    },
    companyTag: {
      ka: 'კომპანია',
      en: 'Company',
    },
    productTag: {
      ka: 'პროდუქტი',
      en: 'Product',
    },
    pauseHint: {
      ka: 'გაჩერება მაუსის მიტანით',
      en: 'Pause on hover or focus',
    },
  },
  inhouseProjects: {
    eyebrow: {
      ka: 'საკუთარი პროდუქტები',
      en: 'Proprietary Products',
    },
    title: {
      ka: 'შიდა პროექტები',
      en: 'Inhouse Projects',
    },
    subtitle: {
      ka: 'დააჭირეთ პროექტს მისი ოფიციალური ვებ-გვერდის სანახავად',
      en: 'Click on any project to explore its official platform',
    },
    tag: {
      ka: 'შიდა პროექტი',
      en: 'Inhouse Project',
    },
  },
  services: {
    tag: {
      ka: 'რას ვაკეთებთ',
      en: 'What we do',
    },
    title: {
      ka: 'ტექნოლოგიური სერვისები ბიზნესის ზრდისთვის',
      en: 'Engineering services built for business velocity',
    },
    viewDetails: {
      ka: 'დეტალების ნახვა',
      en: 'View details & deliverables',
    },
    closeModal: {
      ka: 'დახურვა',
      en: 'Close',
    },
    deliverablesLabel: {
      ka: 'რას მიიღებთ (Deliverables)',
      en: 'Key Deliverables',
    },
    examplesLabel: {
      ka: 'პრაქტიკული მაგალითები',
      en: 'Real-world Examples',
    },
    techLabel: {
      ka: 'ტექნოლოგიური სტეკი',
      en: 'Technology Stack',
    },
  },
  howWeWork: {
    tag: {
      ka: 'მეთოდოლოგია',
      en: 'How we work',
    },
    title: {
      ka: 'გამჭვირვალე ოთხსაფეხურიანი სამუშაო პროცესი',
      en: 'Transparent 4-step delivery lifecycle',
    },
  },
  experience: {
    tag: {
      ka: 'ინდუსტრიული ექსპერტიზა',
      en: 'Industry Experience',
    },
    title: {
      ka: 'გამოცდილება წამყვან სექტორებში',
      en: 'Proven expertise in core industries',
    },
    industriesLabel: {
      ka: 'სექტორები, სადაც გვიმუშავია:',
      en: 'Industries we have delivered for:',
    },
    toolsLabel: {
      ka: 'მეთოდები და ინსტრუმენტები:',
      en: 'Methods & tools:',
    },
  },
  whyUs: {
    tag: {
      ka: 'რატომ ჩვენ',
      en: 'Why choose us',
    },
    title: {
      ka: 'რატომ ირჩევენ Tech Titans-ს საიმედო პარტნიორად',
      en: 'Why decision makers choose Tech Titans',
    },
  },
  contact: {
    tag: {
      ka: 'დაგვიკავშირდით',
      en: 'Get in touch',
    },
    title: {
      ka: 'დაიწყეთ თქვენი პროექტის განხილვა დღესვე',
      en: 'Start your project consultation today',
    },
    subtitle: {
      ka: 'გაგვიზიარეთ თქვენი ამოცანა. ჩვენი ტექნიკური ხელმძღვანელი დაგიკავშირდებათ 24 საათში უფასო კონსულტაციისა და საწყისი შეფასებისთვის.',
      en: 'Share your challenge with us. Our technical lead will get back to you within 24 hours for a complimentary consultation and initial estimate.',
    },
    fields: {
      fullName: {
        label: { ka: 'ვინ ბრძანდებით (სახელი და გვარი)', en: 'Who are you (Full Name)' },
        placeholder: { ka: 'მაგ: სახელი და გვარი', en: 'e.g. First and Last Name' },
      },
      email: {
        label: { ka: 'თქვენი ელ-ფოსტა', en: 'Your email address' },
        placeholder: { ka: 'info@example.com', en: 'info@example.com' },
      },
      phone: {
        label: { ka: 'ტელეფონის ნომერი (არასავალდებულო)', en: 'Phone number (optional)' },
        placeholder: { ka: '+995 XXX XXX XXX', en: '+995 XXX XXX XXX' },
      },
      companyName: {
        label: { ka: 'კომპანიის სახელი (არასავალდებულო)', en: 'Company name (optional)' },
        placeholder: { ka: 'შპს თქვენი კომპანია', en: 'Your Company Ltd.' },
      },
      companySize: {
        label: { ka: 'კომპანიის ზომა (არასავალდებულო)', en: 'Company size (optional)' },
        placeholder: { ka: 'აირჩიეთ თანამშრომელთა რაოდენობა', en: 'Select company employee count' },
        options: [
          { value: '1-10', ka: '1–10 თანამშრომელი', en: '1–10 employees' },
          { value: '11-50', ka: '11–50 თანამშრომელი', en: '11–50 employees' },
          { value: '51-200', ka: '51–200 თანამშრომელი', en: '51–200 employees' },
          { value: '200+', ka: '200+ თანამშრომელი', en: '200+ employees' },
        ],
      },
      comment: {
        label: { ka: 'კომენტარი / პროექტის მოკლე აღწერა', en: 'Comment / Brief project description' },
        placeholder: {
          ka: 'მოგვიყევით რა პროცესის ავტომატიზაცია ან როგორი პროგრამული უზრუნველყოფის შექმნა გსურთ...',
          en: 'Tell us about the process you want to automate or the software you plan to build...',
        },
      },
      privacyConsent: {
        ka: 'ვეთანხმები პერსონალურ მონაცემთა დამუშავების პირობებს და კონფიდენციალურობის პოლიტიკას.',
        en: 'I agree to the processing of personal data in accordance with the Privacy Policy.',
        linkText: { ka: 'კონფიდენციალურობის პოლიტიკა', en: 'Privacy Policy' },
      },
    },
    validation: {
      nameRequired: { ka: 'გთხოვთ მიუთითოთ სახელი', en: 'Please enter your name' },
      nameTooLong: { ka: 'სახელი არ უნდა აღემატებოდეს 100 სიმბოლოს', en: 'Name cannot exceed 100 characters' },
      emailRequired: { ka: 'გთხოვთ მიუთითოთ ელ-ფოსტის მისამართი', en: 'Please enter your email address' },
      emailInvalid: { ka: 'გთხოვთ მიუთითოთ ვალიდური ელ-ფოსტის მისამართი', en: 'Please enter a valid email address' },
      commentRequired: { ka: 'გთხოვთ დატოვოთ კომენტარი თქვენი პროექტის შესახებ', en: 'Please provide a comment about your project' },
      commentTooLong: { ka: 'კომენტარი არ უნდა აღემატებოდეს 2000 სიმბოლოს', en: 'Comment cannot exceed 2000 characters' },
      privacyRequired: { ka: 'ფორმის გასაგზავნად საჭიროა თანხმობა', en: 'Consent is required to send this inquiry' },
    },
    submitButton: {
      idle: { ka: 'მოთხოვნის გაგზავნა', en: 'Send Inquiry' },
      sending: { ka: 'იგზავნება...', en: 'Sending inquiry...' },
    },
    success: {
      title: { ka: 'მადლობა! თქვენი შეტყობინება მიღებულია', en: 'Thank you! Your inquiry has been received' },
      description: {
        ka: 'Tech Titans-ის გუნდი განიხილავს თქვენს მოთხოვნას და 24 საათში დაგიკავშირდებათ მითითებულ ელ-ფოსტაზე.',
        en: 'The Tech Titans team will review your requirements and reach out within 24 hours to the provided email.',
      },
      sendAnother: { ka: 'ახალი შეტყობინების გაგზავნა', en: 'Send another message' },
    },
    error: {
      title: { ka: 'შეტყობინების გაგზავნა ვერ მოხერხდა', en: 'Could not send message' },
      description: {
        ka: 'დაფიქსირდა ტექნიკური შეცდომა. თქვენი შევსებული მონაცემები შენახულია. გთხოვთ სცადოთ ხელახლა.',
        en: 'A technical error occurred. Your entered data has been preserved. Please try again.',
      },
      retry: { ka: 'ხელახლა ცდა', en: 'Retry sending' },
    },
    directContact: {
      title: { ka: 'პირდაპირი კონტაქტი', en: 'Direct Contact' },
      email: 'inbox@techtitans.ge',
      location: { ka: 'თბილისი, საქართველო', en: 'Tbilisi, Georgia' },
      sla: { ka: 'პასუხი 24 საათში', en: 'Response within 24 hours' },
    },
  },
  footer: {
    tagline: {
      ka: 'აპლიკაციები, ვებ-პლატფორმები, AI, გაციფრულება.',
      en: 'Apps, Web, AI, Digitalization.',
    },
    rights: {
      ka: 'ყველა უფლება დაცულია.',
      en: 'All rights reserved.',
    },
    privacyLink: {
      ka: 'კონფიდენციალურობის პოლიტიკა',
      en: 'Privacy Policy',
    },
    teamLeadsLink: {
      ka: 'შეტყობინებების მართვა (გუნდი)',
      en: 'Team Lead Inbox',
    },
    analyticsLink: {
      ka: 'ანალიტიკის მონიტორი',
      en: 'Analytics Monitor',
    },
  },
  privacyModal: {
    title: {
      ka: 'კონფიდენციალურობის პოლიტიკა და მონაცემთა დაცვა',
      en: 'Privacy Policy & Data Protection',
    },
    lastUpdated: {
      ka: 'ბოლო განახლება: 30 ოქტომბერი, 2026',
      en: 'Last updated: October 30, 2026',
    },
    close: {
      ka: 'დახურვა',
      en: 'Close',
    },
  },
};
