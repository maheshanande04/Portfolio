export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Project {
  name: string;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  url?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface AboutRole {
  title: string;
  description: string;
  icon: string;
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
}

export const PORTFOLIO = {
  name: 'Mahesh Anande',
  title: 'Angular Frontend Developer',
  photo: 'assets/profile.png',
  resume: 'assets/Mahesh-Anande-Resume.pdf',
  tagline: 'Building scalable, high-performance web applications in fintech, crypto & blockchain',
  summary:
    'Angular Frontend Developer with 3.9 years of experience building scalable, high-performance web applications in fintech, crypto, and blockchain domains. Strong expertise in Angular (v10–20), TypeScript, RxJS with hands-on experience in real-time systems, WebSocket integrations, and secure API-driven architectures.',
  about: {
    intro:
      'I turn complex business ideas into clean, scalable Angular applications that users actually enjoy using.',
    subIntro:
      'From real-time crypto trading platforms to KYC-enabled investment portals — I specialize in building feature-rich frontends where performance, security, and pixel-perfect UI matter most.',
    roles: [
      {
        title: 'Angular Architecture',
        description:
          'Designing modular apps with lazy-loaded feature modules, shared services, and reusable component libraries.',
        icon: '🧩',
      },
      {
        title: 'Reactive Engineering',
        description:
          'Managing complex async flows with RxJS Observables, reactive forms, and centralized state patterns.',
        icon: '⚡',
      },
      {
        title: 'API & Auth Integration',
        description:
          'Wiring secure REST APIs, JWT interceptors, OTP flows, and real-time WebSocket data streams.',
        icon: '🔐',
      },
      {
        title: 'UI/UX Craftsmanship',
        description:
          'Translating Figma designs into responsive, accessible interfaces with smooth interactions and feedback.',
        icon: '🎨',
      },
    ] as AboutRole[],
    stats: [
      { value: '5+', label: 'Production Apps' },
      { value: '20+', label: 'APIs Integrated' },
      { value: '30%', label: 'Load Time Reduced' },
      { value: '3.9+', label: 'Years Experience' },
    ] as AboutStat[],
    approach: [
      'Component-Driven Development',
      'Mobile-First Responsive Design',
      'Agile & Cross-Functional Collaboration',
      'Performance & Lighthouse Optimization',
    ],
  },
  contact: {
    phone: '7387986404',
    email: 'maheshanande0402@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mahesh-anande/',
  } as ContactInfo,
  skills: [
    {
      title: 'Frontend Technologies',
      skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap'],
    },
    {
      title: 'Architecture & Concepts',
      skills: [
        'Component-based Architecture',
        'Lazy Loading',
        'Change Detection',
        'State Management',
        'Reactive Programming',
      ],
    },
    {
      title: 'Real-Time & Integrations',
      skills: ['WebSockets', 'REST APIs', 'JWT Authentication'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'AWS', 'Postman', 'VS Code', 'FileZilla'],
    },
  ] as SkillCategory[],
  experience: [
    {
      role: 'Angular Developer',
      company: 'Fibit Infotech Pvt Ltd',
      location: 'Pune',
      period: 'Jun 2022 – Present',
      highlights: [
        'Developed scalable Angular applications with reusable components and shared modules, improving development speed and maintainability.',
        'Converted Figma/UI designs into pixel-perfect, responsive interfaces with cross-browser and cross-device compatibility.',
        'Integrated secure REST APIs, JWT-based authentication, and real-time data streams for fintech and crypto platforms.',
        'Implemented RxJS patterns and NgRx state management to handle complex data flows and improve application stability.',
        'Optimized application performance, reducing initial load time by ~30% and significantly improving Lighthouse scores.',
        'Collaborated closely with backend developers, designers, and product owners in Agile/Scrum ceremonies.',
        'Conducted code reviews and followed best practices for clean, maintainable, and testable code.',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'DigitizeBrand Pvt Ltd',
      location: 'Pune, India',
      period: 'Sep 2021 – May 2022',
      highlights: [
        'Built and maintained responsive websites and landing pages aligned with client branding and business goals.',
        'Implemented form handling and database integrations to streamline lead capture and client workflows.',
        'Improved page speed, SEO performance, and user engagement through optimization techniques.',
        'Gained hands-on experience with production deployments and real-world client requirements.',
      ],
    },
  ] as Experience[],
  projects: [
    {
      name: 'Ornamint',
      role: 'Angular Frontend Developer',
      url: 'https://ornamint.org/',
      description:
        'Full-scale Angular investment platform for a silver business — featuring public marketing site, user auth, KYC verification, dual-currency wallets (USDT & INR), investment packages, referral network, and income tracking.',
      highlights: [
        'Built complete auth flows (login, register, OTP, password reset) with Reactive Forms, validation, and secure API integration.',
        'Developed KYC module (PAN, Aadhaar, bank) and dual-currency wallet with deposits, withdrawals, conversion, and transaction history.',
        'Created investment packages, multi-level referral tree, income reports, and integrated 20+ REST APIs via centralized services.',
      ],
      tags: ['Angular 16', 'TypeScript', 'RxJS', 'KYC', 'REST API'],
    },
    {
      name: 'Finorra.ai',
      role: 'Angular Frontend Developer',
      description:
        'Next-generation crypto copy-trading platform where users replicate trades from top-performing traders in real time.',
      highlights: [
        'Architected real-time trading dashboards with WebSocket integration for live market prices and trade execution status.',
        'Built portfolio analytics, performance tracking, and trader discovery modules using reusable Angular components.',
        'Delivered mobile-first responsive UI with RxJS-driven data streams and robust error handling.',
      ],
      tags: ['Angular', 'WebSocket', 'RxJS', 'Real-time'],
    },
    {
      name: 'FinorraOTC',
      role: 'Angular Frontend Developer',
      description:
        'Secure crypto-to-INR OTC exchange platform with live currency conversion, order tracking, and transaction management.',
      highlights: [
        'Engineered USDT–INR deposit, withdrawal, and conversion flows with real-time order status updates.',
        'Implemented JWT-secured API integrations with validation layers and user-friendly transaction feedback.',
        'Designed intuitive OTC trading interface focused on secure, transparent financial operations.',
      ],
      tags: ['Angular', 'REST API', 'JWT', 'Fintech'],
    },
    {
      name: 'PixoLand',
      role: 'Angular Frontend Developer',
      description:
        'NFT marketplace for buying, selling, and showcasing digital land assets with blockchain-backed ownership.',
      highlights: [
        'Developed NFT trading interfaces with blockchain API integration for ownership verification and metadata display.',
        'Built asset gallery, listing, and purchase flows with clean, discovery-focused marketplace UX.',
        'Integrated wallet-connected transactions and responsive layouts across devices.',
      ],
      tags: ['Angular', 'Blockchain', 'NFT', 'Web3'],
    },
    {
      name: 'PixoFarm',
      role: 'Angular Frontend Developer',
      description:
        'Multi-token crypto staking platform supporting Pixo, USDT, and BNB with reward tracking and withdrawal management.',
      highlights: [
        'Built staking dashboards with reward calculators, history views, and guided withdrawal workflows.',
        'Implemented reactive state patterns for real-time reward tracking across multiple token types.',
        'Improved staking adoption by ~25% through simplified UX and streamlined onboarding.',
      ],
      tags: ['Angular', 'Crypto', 'Staking', 'Dashboard'],
    },
  ] as Project[],
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'Arvind Gavali College of Engineering',
      location: 'Satara',
      period: '2018 – 2022',
    },
  ] as Education[],
};
