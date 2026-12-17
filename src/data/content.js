/**
 * Content strategy:
 * Keep language specific, outcome-focused, and easy to scan.
 * Every claim here should be defensible in an interview.
 */

export const projects = [
    {
        id: 1,
        slug: "bioassetpro",
        title: "BioAssetPro Farm ERP",
        description: "An integrated farm ERP for Nigerian livestock farms where every operational record is simultaneously a financial posting — with full PAYE, VAT and NHF compliance.",
        tags: ["React", "TypeScript", "Double-entry Ledger", "Design System"],
        image: "assets/bioassetpro-hero.png",
        link: null,
        liveLink: null,
        access: "Licensed privately to cooperatives and farms — no public demo.",
        deviceType: "browser",
        metadata: {
            client: "BioAssetPro",
            studio: "Airovia Technologies",
            industry: "AgriTech / ERP",
            type: "Farm Operations & Accounting Platform",
            year: "2026"
        },
        gallery: [
            "assets/bioassetpro-hero.png",
            "assets/bioassetpro-screen-1.png",
            "assets/bioassetpro-screen-2.png",
            "assets/bioassetpro-screen-3.png",
            "assets/bioassetpro-screen-4.png"
        ],
        caseStudy: {
            overview: "BioAssetPro is a farm ERP built for Nigerian livestock operations. Poultry and snail production, buying, selling, stores, feed milling, payroll and the general ledger all live in one system — so recording a daily round is also an accounting event.",
            goal: "Let a farm manager record what happened on the farm in plain language, and have a CFO see a correct, auditable set of books at the end of it — without either of them learning the other's job.",
            challenge: "Accounting software is accurate and unusable; farm software is usable and financially meaningless. Bridging them meant exposing double-entry rigour through an interface that never asks a farmhand to understand a journal entry.",
            strategy: "I designed two readings of the same data — an operational surface and a finance surface — and let the interface explain its own accounting in plain English at the moment a posting happens.",
            leadership: "I owned the product's interface architecture end to end: the module system, the role-aware navigation, the design language, and the component patterns that keep dense accounting screens legible.",
            sections: [
                {
                    title: "01. Context",
                    content: "Farms run on paper and WhatsApp; their accountants run on spreadsheets that arrive weeks later. The two never reconcile. The product had to collapse that gap without turning daily farm work into data entry."
                },
                {
                    title: "02. What I designed",
                    content: "Two lanes over one dataset. Operational users see Flocks, Daily round, Eggs, Incubation, Feeding and Health. Finance users see Buying, Selling, Store, Money, Books and Approvals. The same purchase order appears in both, described in the vocabulary each role actually uses.",
                    list: [
                        "Role-aware navigation with a dedicated finance lane for CFO/administrator users",
                        "Plain-language ledger explanations surfaced inline at the point of posting",
                        "Approval gates that block goods receipt until a human has signed off",
                        "A 'Needs attention' surface that names the specific blocked posting and why",
                        "Command palette for cross-module navigation in a deep hierarchy"
                    ]
                },
                {
                    title: "03. What I built",
                    content: "A modular React and TypeScript front end spanning two livestock verticals (PoultryPro, SnailPro) and a shared AgriPro Core, over dense accounting views: trial balance, journals, audit trail, payroll runs, timesheets and stage-level cost allocation.",
                    list: [
                        "Module architecture shared across livestock verticals",
                        "Dense table and form patterns for ledger, payroll and cost-pool screens",
                        "Multi-step dialogs that preserve entries when users step backwards",
                        "Nigerian statutory payroll handling: PAYE, VAT and NHF",
                        "Stage-level cost allocation UI (feed, labour, medication) by driver and rate"
                    ]
                },
                {
                    title: "04. Outcome",
                    content: "Operational records and financial records stopped being two separate jobs. A farm's books are now a by-product of running the farm rather than a monthly reconstruction of it.",
                    impact: {
                        metric: "738 automated tests passing",
                        description: "Full double-entry accounting behind every operational action, with Nigerian statutory compliance built in rather than bolted on."
                    }
                }
            ]
        }
    },
    {
        id: 2,
        slug: "cityrider",
        title: "CityRider Logistics Platform",
        description: "A production logistics platform for a courier business — staff operations, a rider portal and public package tracking in one Next.js and NestJS monorepo.",
        tags: ["Next.js", "NestJS", "Turborepo", "PostgreSQL"],
        image: "assets/cityrider-hero.png",
        link: null,
        liveLink: "https://cityriders-demo.onrender.com",
        liveNote: "Hosted on a free tier — the first load can take up to a minute to wake the server.",
        deviceType: "browser",
        metadata: {
            client: "CityRider Logistics",
            studio: "Airovia Technologies",
            industry: "Logistics",
            type: "Courier Operations Platform",
            year: "2026"
        },
        gallery: [
            "assets/cityrider-hero.png",
            "assets/cityrider-screen-1.png",
            "assets/cityrider-screen-2.png",
            "assets/cityrider-screen-3.png",
            "assets/cityrider-screen-4.png",
            "assets/cityrider-screen-5.png"
        ],
        caseStudy: {
            overview: "CityRider runs a courier business end to end: dispatchers assign riders, riders work a mobile-friendly queue, customers watch their own shipments, and anyone with a tracking number can follow a package without an account.",
            goal: "Replace the phone calls and spreadsheets a small courier runs on with one system that covers the full delivery lifecycle — dispatch, delivery, invoicing and the books behind them.",
            challenge: "Four audiences with incompatible needs share one dataset: a dispatcher wants density, a rider on a motorcycle wants one decision at a time, a customer wants reassurance, and an accountant wants an auditable trail.",
            strategy: "I designed each portal around the single question its user opens the app to answer, then built them from one shared component library so four very different surfaces still feel like one product.",
            leadership: "I set the monorepo boundaries, the shared type and UI packages, and the conventions that keep the staff, rider and public surfaces consistent as features land.",
            sections: [
                {
                    title: "01. Context",
                    content: "A courier's day is a sequence of handoffs — booked, assigned, picked up, in transit, delivered or failed — and every handoff is a moment where information gets lost in a phone call. The platform had to make each transition a recorded event instead."
                },
                {
                    title: "02. What I designed",
                    content: "Four distinct surfaces over one source of truth: a dense dispatcher console, a mobile-first rider queue, a reassuring customer portal, and a public tracking page that needs no login.",
                    list: [
                        "Dispatcher console leading with what is blocked: packages awaiting assignment, failed deliveries, overdue invoices",
                        "Rider queue reduced to the next delivery, its recipient, address and handling notes",
                        "Customer portal showing shipments, invoices and account statement in plain terms",
                        "Public tracking by number, with no account required",
                        "Printable branded invoices generated from delivery records"
                    ]
                },
                {
                    title: "03. What I built",
                    content: "A Turborepo and pnpm monorepo: Next.js 15 App Router on the front, NestJS 10 behind it, PostgreSQL and Prisma underneath, with shared packages for types, UI, validation and database access.",
                    list: [
                        "Next.js 15 App Router with React 19 and Tailwind CSS",
                        "NestJS 10 REST API documented with Swagger/OpenAPI",
                        "PostgreSQL 16 and Prisma 6 behind a shared database package",
                        "TanStack Query for data fetching, React Hook Form and Zod for forms",
                        "Role-based access across Administrator, Manager, Accountant, Dispatcher and Rider",
                        "Mandatory TOTP enrolment for admin and dispatcher accounts, with encrypted secrets",
                        "Operations, finance and admin modules: packages, vehicles, maintenance, payroll, accounting, reconciliation and an audit log"
                    ]
                },
                {
                    title: "04. Outcome",
                    content: "One platform now covers the whole delivery lifecycle — from a package being booked to the invoice being reconciled — with each role seeing only the slice of it they need.",
                    impact: {
                        metric: "4 surfaces, 1 shared design system",
                        description: "Dispatcher console, rider queue, customer portal and public tracking built from one component library across a Turborepo monorepo."
                    }
                }
            ]
        }
    },
    {
        id: 3,
        slug: "credbevy",
        title: "CredBevy Lending & Wallet App",
        description: "A consumer lending and wallet product built end to end — a Flutter app shipping to Android, iOS and web, backed by a Laravel API for loans, wallets, repayments and bank accounts.",
        tags: ["Flutter", "Dart", "Laravel", "Mobile"],
        image: "assets/credbevy-hero.png",
        link: null,
        liveLink: null,
        deviceType: "mobile",
        metadata: {
            client: "CredBevy",
            studio: "Airovia Technologies",
            industry: "Consumer Lending",
            type: "Lending & Wallet Product",
            year: "2022 – 2026"
        },
        gallery: [
            "assets/credbevy-screen-1.png",
            "assets/credbevy-screen-2.png",
            "assets/credbevy-screen-3.png",
            "assets/credbevy-screen-4.png"
        ],
        caseStudy: {
            overview: "CredBevy is a consumer lending and wallet product delivered as a full stack: a Flutter client shipping to Android, iOS and web, and a Laravel API covering loans, wallets, repayments and bank account management.",
            goal: "Give borrowers a trustworthy, low-friction path from comparing lenders to repaying a loan, on whatever device and connection they have.",
            challenge: "Money products fail on ambiguity. A balance that lags, a repayment whose state is unclear, or a hidden fee costs trust immediately — and in lending, trust is the whole product.",
            strategy: "I designed around explicit states rather than spinners, put every rate and fee in front of the user before they commit, and built the client so the same flows ship to three platforms from one codebase.",
            leadership: "I set the client architecture and release standards across platforms, and defined the API contract the mobile and web clients share.",
            sections: [
                {
                    title: "01. Context",
                    content: "Borrowers apply, track and repay from mid-range Android devices on unreliable networks. Every design decision had to survive that environment rather than assume it away."
                },
                {
                    title: "02. What I designed",
                    content: "An onboarding that leads with lender comparison — every rate and fee visible side by side before a commitment — then guided application and repayment journeys with explicit state at each step: what is approved, what is pending, what is owed and when.",
                    list: [
                        "Lender comparison surfaced before application, not after",
                        "Loan calculator and duration picker that show the cost of each choice",
                        "Wallet home leading with available balance and loan progress",
                        "Repayment and credit-score flows with unambiguous success states",
                        "Offline sandbox mode clearly labelled as fictional money"
                    ]
                },
                {
                    title: "03. What I built",
                    content: "A multi-flavour Flutter application with an offline sandbox for sales and QA, against a Laravel API handling loans, wallets, repayments, bank account linking, notifications and real-time events.",
                    list: [
                        "One Flutter codebase shipping to Android, iOS and web",
                        "Multi-flavour builds with an offline sandbox mode for demos and QA",
                        "Laravel API for loans, wallets, repayments and bank account management",
                        "Push notifications via Firebase Cloud Messaging",
                        "Real-time balance and status updates over Pusher",
                        "Role and permission layer for internal operations users"
                    ]
                },
                {
                    title: "04. Outcome",
                    content: "One product team, one codebase and three platforms — with the comparison, application, wallet and repayment flows behaving identically on each.",
                    impact: {
                        metric: "3 platforms from one codebase",
                        description: "Android, iOS and web shipped from a single Flutter client against a shared Laravel API."
                    }
                }
            ]
        }
    },
    {
        id: 4,
        slug: "ariya",
        title: "Ariya Event Planning Platform",
        description: "End-to-end event planning product covering event websites, registries, guest lists, vendors, ticketing, budgets and seating in one workspace.",
        tags: ["React", "NestJS", "PostgreSQL", "Prisma"],
        image: "assets/ariya-hero.png",
        link: "https://github.com/johnthebelovedcoder/Ariya-backend",
        liveLink: "https://ariya-hqw-eb.vercel.app/",
        deviceType: "browser",
        metadata: {
            client: "Ariya",
            studio: "Airovia Technologies",
            industry: "Event Planning SaaS",
            type: "Multi-Sided Planning Platform",
            year: "2023 – Present"
        },
        gallery: [
            "assets/ariya-hero.png"
        ],
        caseStudy: {
            overview: "Ariya is an end-to-end event planning platform where users manage event websites, registries, guests, vendors, ticketing, budgets and seating from one workspace.",
            goal: "Support three user types — individual planners, professional planners and vendors — without fragmenting the product into three disconnected apps.",
            challenge: "Localisation and scale at the same time: country-specific pricing and formats, variable network quality, and heavy traffic bursts when an event goes live.",
            strategy: "I treated this as a product design and a systems problem at once: keep the interface consistent across roles, keep regional logic predictable behind the scenes, and protect the critical flows under load.",
            leadership: "I owned the frontend–backend contract, aligned implementation with product behaviour, and set the deployment standards the team releases against.",
            sections: [
                {
                    title: "01. Context",
                    content: "Three distinct users — individual planners, professional planners and vendors — have different goals but collaborate around the same event data. Splitting them into separate products would have split the data with them."
                },
                {
                    title: "02. What I designed",
                    content: "Role-specific workflows for planning, operations and vendor participation, sharing one product language so handoffs between user types stay predictable."
                },
                {
                    title: "03. What I built",
                    content: "The planning experience on React and Vite against a NestJS API, with modules for event pages, registries, guest lists, vendors, tickets, budgets and seating — plus the protections and observability needed for launch-day traffic.",
                    list: [
                        "Versioned REST API in NestJS and TypeScript, documented with Swagger",
                        "Prisma and PostgreSQL data layer",
                        "Redis-backed queues and endpoint rate limiting",
                        "Real-time updates over WebSockets for live event activity",
                        "Regional content and pricing handling across multiple markets"
                    ]
                },
                {
                    title: "04. Outcome",
                    content: "A genuinely all-in-one planning product: three user types coordinating inside one system instead of stitching together a website builder, a spreadsheet and a ticketing tool."
                }
            ]
        }
    }
];

export const experience = [
    {
        role: "Design Engineer",
        company: "BioAssetPro",
        location: "Lagos, Nigeria · Remote",
        period: "Feb 2026 – Present",
        type: "Full-time",
        summary: "Designed and built an integrated farm ERP for Nigerian livestock operations, where every operational record is simultaneously a financial posting.",
        bullets: [
            "Designed two readings of one dataset — an operational surface for flocks, daily rounds, incubation, feeding and health, and a finance surface for buying, selling, stores, money and books — so each role meets the same record in its own vocabulary.",
            "Built the interface over a double-entry ledger, with plain-language explanations of each posting at the moment it happens, so farm staff never have to read a journal entry.",
            "Implemented Nigerian statutory compliance across payroll and tax — PAYE, VAT and NHF — alongside approval gates that block goods receipt before sign-off.",
            "Owned the interface architecture end to end: the module system, role-aware navigation, design language and the component patterns that keep dense accounting screens legible.",
            "Shipped on React and TypeScript with 738 passing automated tests across the product."
        ]
    },
    {
        // TODO (Timilehin): confirm the period — set to the year the engagement ran.
        role: "Design Engineer",
        company: "CityRider Logistics",
        location: "Lagos, Nigeria · Remote",
        period: "2026",
        type: "Contract",
        summary: "Designed and built a courier operations platform covering the full delivery lifecycle — dispatch, delivery, invoicing and the books behind them.",
        bullets: [
            "Shipped four surfaces from one shared component library: a dispatcher console, a mobile-first rider queue, a customer portal and public package tracking.",
            "Built a Turborepo and pnpm monorepo on Next.js 15 App Router and NestJS 10, with shared packages for types, UI, validation and database access.",
            "Modelled the data layer in PostgreSQL 16 and Prisma 6, with a versioned REST API documented in Swagger and rate limiting via NestJS Throttler.",
            "Implemented role-based access across Administrator, Manager, Accountant, Dispatcher and Rider, with mandatory TOTP enrolment for admin and dispatcher accounts.",
            "Delivered the finance side alongside operations: payments, expenses, payroll, accounting, reconciliation, an audit log and printable branded invoices generated from delivery records."
        ]
    },
    {
        role: "Senior Design Engineer",
        company: "CredBevy",
        location: "Nigeria",
        period: "Dec 2022 – Feb 2026",
        type: "Full-time",
        summary: "Led the bridge between product design and engineering on a consumer lending and wallet product shipping to Android, iOS and web.",
        bullets: [
            "Shipped a multi-flavour Flutter client to Android, iOS and web from one codebase, including an offline sandbox mode for demos and QA.",
            "Built the loan comparison, application, wallet and repayment journeys against a Laravel API covering loans, wallets, repayments and bank account linking.",
            "Integrated Firebase Cloud Messaging for push and Pusher for real-time balance and status updates.",
            "Designed onboarding so every rate and fee from competing licensed lenders is visible before a borrower commits.",
            "Mentored engineers on client architecture patterns while raising code review standards across the team."
        ]
    },
    {
        role: "Design Engineer",
        company: "Plearnty (Sterling Bank Subsidiary)",
        location: "Nigeria",
        period: "Aug 2024 – Aug 2025",
        type: "Contract",
        summary: "Designed and built the interactive web experience for a gamified educational platform that rewards users as they learn.",
        bullets: [
            "Engineered an engaging, high-performance quiz interface, optimizing for fast feedback loops and smooth transitions.",
            "Collaborated closely with product stakeholders to translate gamification concepts into a scalable, high-fidelity UI.",
            "Integrated real-time reward mechanics, ensuring state consistency and a seamless user experience across the platform."
        ]
    },
    {
        role: "Design Engineer (Design Systems Lead)",
        company: "Business in My Pocket (BiMP)",
        location: "Nigeria",
        period: "Jul 2023 – Jul 2024",
        type: "Contract",
        summary: "Architected a unified React design system to bridge the gap between design vision and production code for a real estate marketplace.",
        bullets: [
            "Created a headless component library with Radix UI and accessible keyboard-first interactions.",
            "Documented components in Storybook and added Chromatic visual tests to prevent UI regressions.",
            "Mapped Tailwind tokens to Figma variables, improving consistency and reducing handoff friction.",
            "Guided migration from legacy custom CSS to the design system, reducing feature delivery time by 30%."
        ]
    },
    {
        role: "Design Engineer",
        company: "Total IT Stores",
        location: "Nigeria",
        period: "Sep 2023 – Dec 2023",
        type: "Contract",
        summary: "Crafted high-performance e-commerce and booking experiences with a focus on polished interactions using Next.js.",
        bullets: [
            "Delivered SEO-friendly storefronts with minimal client payloads and faster page loads.",
            "Implemented reliable client-side state for advanced filters and dynamic catalog search.",
            "Improved checkout reliability through stronger validation and edge-case handling."
        ]
    },
    {
        role: "Lead Design Engineer",
        company: "Davino Group of Companies",
        location: "Nigeria, Kenya, Guinea",
        period: "Sep 2022 – Dec 2022",
        type: "Full-time",
        summary: "Directed frontend strategy and UX implementation for corporate platforms across three international markets.",
        bullets: [
            "Integrated headless CMS platforms (Sanity and Contentful) so non-technical teams could publish independently.",
            "Delivered cross-browser interfaces with asset optimization tuned for lower-bandwidth networks.",
            "Adopted modular CSS patterns that scaled cleanly across multiple regional products."
        ]
    },
    {
        role: "Founding Design Engineer",
        company: "TeenPay Africa",
        location: "Nigeria",
        period: "Mar 2022 – Sep 2022",
        type: "Full-time",
        summary: "Established the design-to-code foundation for a cross-platform fintech product, ensuring high-fidelity delivery across web and mobile.",
        bullets: [
            "Set up a Turborepo monorepo with shared types and schemas across web and mobile clients.",
            "Designed smooth React Native Reanimated flows that maintained 60fps interactions.",
            "Implemented real-time account linking with WebSockets and Server-Sent Events.",
            "Configured Fastlane pipelines for automated App Store and Google Play releases."
        ]
    },
    {
        role: "Design Engineer",
        company: "XXOL Care",
        location: "Nigeria",
        period: "Aug 2021 – Mar 2022",
        type: "Full-time",
        summary: "Led UX modernization and performance overhaul, migrating a legacy SPA to a polished Next.js experience.",
        bullets: [
            "Modeled multi-step booking flows in XState to eliminate unpredictable interface states.",
            "Used edge caching, dynamic imports, and `next/image` to reduce LCP by over 50%.",
            "Moved styling to a utility-first Tailwind setup, improving consistency and team velocity."
        ]
    }
];

export const skills = {
    languages: ["TypeScript", "JavaScript (ES6+)", "Dart", "PHP", "HTML5", "CSS3/SASS"],
    frameworks: ["React.js", "Next.js", "React Native", "Flutter", "NestJS", "Laravel", "Node.js", "Vite"],
    stateManagement: ["TanStack Query", "Zustand", "Redux Toolkit", "Context API", "XState"],
    styling: ["Tailwind CSS", "Radix UI", "Styled Components", "CSS Modules", "Framer Motion"],
    design: ["Figma", "Design Systems", "Component Libraries", "Interaction Design", "Accessibility (WCAG/WAI-ARIA)", "Prototyping"],
    platforms: ["Web", "iOS", "Android", "Responsive Design", "Cross-Platform Architecture"],
    tools: ["Git/GitHub", "Turborepo", "Prisma", "PostgreSQL", "Storybook", "Jest", "React Testing Library", "GitHub Actions"]
};

export const personalInfo = {
    name: "TIMILEHIN ORIPELOYE",
    title: "Design Engineer — Product Design + Frontend Engineering (Web & Mobile)",
    email: "timilehinoripeloye@gmail.com",
    phone: "+234 905 538 0387",
    location: "Lagos, Nigeria",
    timezone: "WAT (UTC+1)",
    availability: "Open to remote roles with EU and US-East overlap",
    linkedin: "linkedin.com/in/oripeloye-timilehin-6a2835156",
    github: "github.com/johnthebelovedcoder",
    portfolio: "johnthebelovedcoder.github.io/DesignEngineer",
    portfolioUrl: "https://johnthebelovedcoder.github.io/DesignEngineer/",
    studio: "Airovia Technologies",
    summary: "I am a Design Engineer with 5+ years of experience building high-fidelity web and mobile products. I work at the intersection of design thinking and production code, specialising in design systems, interaction design, and performant frontend architecture.",
    education: "B.Eng, Mechanical Engineering — University of Lagos (UNILAG) | 2015 – 2020"
};
