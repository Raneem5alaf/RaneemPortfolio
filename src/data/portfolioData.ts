export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  period?: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  artworkTheme: 'ocean' | 'desert' | 'lunar' | 'architecture' | 'commerce';
  tabColor: string;
  imageUrl?: string;
  gallery?: { src: string; caption: string }[];
  showcaseIndices?: [number, number, number];
  githubUrl?: string;
}

export const PROFILE = {
  name: 'Raneem Alkhaldi',
  displayLines: ['RANEEM', 'ALKHALDI'],
  title: 'Systems Analyst & UI/UX Designer',
  summary:
    'A detail-oriented Systems Analyst & UI/UX Designer specialized in the full lifecycle of digital product development. Expert at transforming complex business requirements into functional system architectures and intuitive, user-centered interfaces for web and mobile platforms.',
  phone: '0554474290',
  email: 'raneem.5alaf@gmail.com',
  location: 'Saudi Arabia',
  githubUrl: 'https://github.com/Raneem5alaf',
  cvPdfUrl: '/assets/aistudio/Raneem_Alkhaldi_c603a26d.pdf',
  education: {
    institution: 'College of Computers and Information Technology',
    degree: 'Computer Science',
    period: '2018 – 2023',
  },
  experiences: [
    {
      id: 'turki-omar',
      role: 'Systems Analyst',
      company: 'Turki Omar Group',
      location: 'Saudi Arabia',
      period: 'Apr 2026 – Present',
      highlights: [
        'End-to-End System Analysis & Design: Conducting comprehensive system analysis to define business logic, followed by designing high-fidelity UI/UX for both web and mobile applications.',
        'User-Centric Architecture: Translating complex functional requirements into intuitive wireframes and interactive prototypes using Figma, ensuring a seamless bridge between system logic and user experience.',
        'Cross-Platform Design: Spearheading the UI/UX design for diverse digital products (Web & Mobile), focusing on scalability, accessibility, and modern design standards.',
        'Technical Bridging: Acting as a primary link between stakeholders and developers by delivering detailed system specifications alongside visual design assets.',
      ],
    },
    {
      id: 'matrixs',
      role: 'Web Developer & Quality Analyst',
      company: 'Matrixs Group',
      location: 'Saudi Arabia',
      period: 'Jun 2025 – Apr 2026',
      highlights: [
        'Engineered and deployed multiple scalable web applications using ASP.NET Core MVC, reducing manual processing time for clients through automated workflows.',
        'Led the UI/UX design phase for 5+ client projects, creating high-fidelity prototypes in Figma that bridged the gap between client vision and technical execution.',
        'Ensured 100% product quality by executing rigorous functional and UI/UX testing cycles, documenting defects, and delivering data-driven quality reports to stakeholders.',
        'Optimized e-commerce operations on the Salla platform, streamlining order fulfillment workflows and improving catalogue management efficiency.',
        'Coordinated Excel-based project timelines and sprint trackers to align cross-departmental tasks and maintain on-schedule delivery.',
      ],
    },
    {
      id: 'kfmc',
      role: 'Cooperative Trainee – Business Analysis & Web Development',
      company: 'King Fahad Medical City',
      location: 'Saudi Arabia',
      period: 'Jun 2022 – Aug 2022',
      highlights: [
        'Gained hands-on experience developing healthcare web applications using ASP.NET Core, C#, HTML, CSS, and JavaScript within a regulated medical environment.',
        'Supported business analysis activities, contributed to technical documentation, and assisted in testing cycles for internal clinical management systems.',
      ],
    },
  ] as ExperienceItem[],
  trainings: [
    {
      id: 'tuwaiq',
      title: 'ASP.NET Core MVC (60 Hours)',
      organization: 'Tuwaiq Academy',
      highlights: [
        'Mastered MVC architecture, SQL Server integration, and secure authentication protocols.',
      ],
    },
    {
      id: 'wse',
      title: 'English Language Training',
      organization: 'Wall Street English',
      period: 'Jun – Oct 2024',
      highlights: [
        'Intensive program focused on workplace English, business writing, and presentation skills.',
      ],
    },
  ] as TrainingItem[],
  skills: {
    systemsAndDesign: [
      'System Architecture',
      'Requirements Analysis',
      'UI/UX Design',
      'Figma',
      'Prototyping',
      'Responsive Design',
    ],
    programmingAndDb: [
      'C#',
      'ASP.NET Core MVC',
      'JavaScript',
      'SQL Server',
      'HTML5 / CSS3',
    ],
    professional: [
      'Analytical Thinking',
      'Stakeholder Communication',
      'Quality Assurance (QA)',
      'Project Timelines',
    ],
    languages: ['English'],
  },
};

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'azm-mobile-app',
    category: 'AUTOMOTIVE UI/UX',
    title: 'عزم | Azm',
    year: '2026',
    role: 'Systems Analyst & UI/UX Designer',
    summary:
      'تطبيق رقمي يربط بين المستخدمين، ورش السيارات، ومزودي خدمات السطحات؛ لتسهيل طلب خدمات الصيانة والنقل بشكل سريع ومنظم عبر رحلة استخدام موجهة من 6 خطوات تشمل تحديد نوع الخدمة والمركبة والموقع، متابعة حالة الطلب، وتوفير خيارات الدفع الإلكتروني.',
    deliverables: [
      'تصميم تجربة المستخدم وواجهات متكاملة للمستخدم (User)',
      'تصميم واجهات وتدفقات العمل لورش الصيانة ومزودي خدمات السطحات (Service Provider)',
      'تصميم لوحة التحكم الإدارية لإدارة المنصة والطلبات (Admin Dashboard)',
    ],
    stack: ['Figma', 'Mobile UI/UX', 'User · Provider · Admin', 'Arabic RTL'],
    artworkTheme: 'ocean',
    tabColor: '#DC2626',
    gallery: [
      { src: '/assets/aistudio/IMG_9531_06b5f73f.PNG', caption: 'Splash Screen' },
      { src: '/assets/aistudio/IMG_9532_6bd37283.PNG', caption: 'Account Type Selection' },
      { src: '/assets/aistudio/IMG_9533_0d16ffbc.PNG', caption: 'OTP Verification' },
      { src: '/assets/aistudio/IMG_9537_ce0a9381.PNG', caption: 'Step 1 · Service Type' },
      { src: '/assets/aistudio/IMG_9534_ec053fad.PNG', caption: 'Step 2 · Vehicle Selection' },
      { src: '/assets/aistudio/IMG_9535_62876b7e.PNG', caption: 'Step 4 · Location Picker' },
      { src: '/assets/aistudio/IMG_9536_19656b5b.PNG', caption: 'Step 6 · Order Confirmation' },
      { src: '/assets/aistudio/IMG_9538_bec74d1b.PNG', caption: 'Order Status · Pending Review' },
    ],
  },
  {
    id: 'promo-mobile-app',
    category: 'E-COMMERCE UI/UX',
    title: 'برومو | Promo',
    year: '2025',
    role: 'Systems Analyst & UI/UX Designer',
    summary:
      'تطبيق رقمي يهدف إلى تسهيل الوصول إلى الخدمات والعروض الترويجية، وربط المستخدمين بمزودي الخدمات من خلال منصة موحدة تتيح استعراض الخدمات والاستفادة منها، مع توفير نظام إداري لإدارة المنصة.',
    deliverables: [
      'تصميم تجربة المستخدم وواجهات متكاملة للمستخدم (User)',
      'تصميم واجهات وتدفقات العمل لمزود الخدمة (Service Provider)',
      'تصميم لوحة التحكم الإدارية لإدارة المنصة (Admin Dashboard)',
    ],
    stack: ['Figma', 'Mobile UI/UX', 'User · Provider · Admin', 'Arabic RTL'],
    artworkTheme: 'desert',
    tabColor: '#4C1D95',
    showcaseIndices: [1, 2, 5],
    gallery: [
      { src: '/assets/aistudio/IMG_9539_f54b1ea3.PNG', caption: 'Splash Screen' },
      { src: '/assets/aistudio/IMG_9540_7afeafae.PNG', caption: 'Onboarding · Discover Stores' },
      { src: '/assets/aistudio/IMG_9541_37fea05a.PNG', caption: 'Welcome · Customer & Merchant Portal' },
      { src: '/assets/aistudio/IMG_9542_8377b274.PNG', caption: 'Sign In · Phone & Merchant Access' },
      { src: '/assets/aistudio/IMG_9543_a4819bde.PNG', caption: 'Saved Addresses' },
      { src: '/assets/aistudio/IMG_9544_427a23d8.PNG', caption: 'My Orders · Live Tracking' },
      { src: '/assets/aistudio/IMG_9545_5d3c55a6.jpg', caption: 'Order Review & Pickup Checkout' },
    ],
  },
  {
    id: 'fahm-mobile-app',
    category: 'EDTECH UI/UX',
    title: 'فهم | Fahm',
    year: '2025',
    role: 'Systems Analyst & UI/UX Designer',
    summary:
      'منصة تعليمية إلكترونية تهدف إلى ربط الطلاب بالمعلمين وتوفير بيئة تعليمية متكاملة، تتيح للطلاب الاشتراك في الدورات التعليمية ومتابعة المحاضرات المسجلة وحضور الحصص المباشرة والاستفادة من المكتبة التعليمية.',
    deliverables: [
      'تصميم تجربة المستخدم وواجهات متكاملة للمستخدم (User)',
      'تصميم واجهات وتدفقات العمل لمزود الخدمة (Service Provider)',
      'تصميم لوحة التحكم الإدارية لإدارة المنصة (Admin Dashboard)',
    ],
    stack: ['Figma', 'Mobile UI/UX', 'User · Provider · Admin', 'Arabic RTL'],
    artworkTheme: 'lunar',
    tabColor: '#0B3574',
    showcaseIndices: [5, 0, 4],
    gallery: [
      { src: '/assets/aistudio/IMG_9547_cc03f039.PNG', caption: 'Welcome · Student & Teacher Portal' },
      { src: '/assets/aistudio/IMG_9548_b272f6d5.PNG', caption: 'Sign In · Member Access' },
      { src: '/assets/aistudio/IMG_9549_82d0c053.PNG', caption: 'Sign Up · Account Role Selection' },
      { src: '/assets/aistudio/IMG_9550_67bbb6b0.PNG', caption: 'Dashboard & Quick Navigation' },
      { src: '/assets/aistudio/IMG_9551_f477341b.PNG', caption: 'Live Sessions & Schedule' },
      { src: '/assets/aistudio/IMG_9552_84428a56.PNG', caption: 'Educational PDF Library' },
    ],
  },
  {
    id: 'marasim-mobile-app',
    category: 'EVENTS UI/UX',
    title: 'مراسم | Marasim',
    year: '2025',
    role: 'Systems Analyst & UI/UX Designer',
    summary:
      'منصة رقمية متخصصة في تنظيم وإدارة الفعاليات والمناسبات، تهدف إلى تسهيل وصول العملاء إلى مزودي خدمات الفعاليات، واستعراض الخدمات والتواصل مع مقدميها، من خلال تجربة رقمية متكاملة تربط الطرفين.',
    deliverables: [
      'تصميم تجربة المستخدم وواجهات متكاملة للمستخدم (User)',
      'تصميم واجهات وتدفقات العمل لمزود الخدمة (Service Provider)',
      'تصميم لوحة التحكم الإدارية لإدارة المنصة (Admin Dashboard)',
    ],
    stack: ['Figma', 'Mobile UI/UX', 'User · Provider · Admin', 'Arabic RTL'],
    artworkTheme: 'commerce',
    tabColor: '#DB2777',
    showcaseIndices: [2, 0, 5],
    gallery: [
      { src: '/assets/aistudio/IMG_9553_99f582f5.PNG', caption: 'Splash Screen' },
      { src: '/assets/aistudio/IMG_9554_3114e11b.PNG', caption: 'Welcome · Client & Provider Access' },
      { src: '/assets/aistudio/IMG_9555_749cb604.PNG', caption: 'Home · Categories & Active Orders' },
      { src: '/assets/aistudio/IMG_9556_79e4cc57.PNG', caption: 'Select Event Type' },
      { src: '/assets/aistudio/IMG_9557_567c78e8.PNG', caption: 'Event Details & Brief' },
      { src: '/assets/aistudio/IMG_9558_c2a1aae2.PNG', caption: 'Order Milestone Tracking' },
      { src: '/assets/aistudio/IMG_9559_ffb6f79a.PNG', caption: 'Payment Methods · Apple Pay & Mada' },
      { src: '/assets/aistudio/IMG_9560_fc75bd86.PNG', caption: 'Service Rating & Feedback' },
    ],
  },
];
