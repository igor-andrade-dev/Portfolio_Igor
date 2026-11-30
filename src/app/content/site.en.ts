import { PortfolioContent } from './site';

export const siteEn: PortfolioContent = {
    name: 'Igor Andrade',
    role: 'Software Developer · Backend, Application Security & Cloud',
    heroDescription:
        'I build and maintain web systems, focusing on backend business logic, relational databases, access permissions, Linux/AWS environments, and troubleshooting issues.',
    impact: 'Backend development, issue investigation, and security applied in code.',
    email: 'igormtba@gmail.com',
    links: {
        linkedin: 'https://www.linkedin.com/in/igor-andrade-dev/',
        github: 'https://github.com/igor-andrade-dev',
        devto: 'https://dev.to/igordevfullstack',
        resumePt: 'assets/resume/Igor_Pt_Br.pdf',
        resumeEn: 'assets/resume/Igor_EN.pdf',
        photo: 'assets/igor.jpg',
        regulatrackRepo: 'https://github.com/igor-andrade-dev/RegulaTrack',
        regulatrackApp: 'https://regulatrack.duckdns.org',
        regulatrackApi:
            'https://regulatrack-api.duckdns.org/swagger-ui/index.html',
        ctfWriteups: 'https://github.com/igor-andrade-dev/ctf-writeups',
        apiSecurity: 'https://github.com/igor-andrade-dev/api-security-testing',
        meuMomentoPrivacy:
            'https://github.com/igor-andrade-dev/meu-momento-privacidade',
        certificate:
            'https://drive.google.com/file/d/1Ca7xHzrcTt5f3pLo9Sua1WgAHXBqRk9r/view',
    },
    seo: {
        home: {
            title: 'Igor Andrade | Software Developer — Backend, Application Security & Cloud',
            description:
                'Professional experience as a Software Developer working on web systems, backend, application security, Linux, and AWS.',
            path: '/',
        },
        regulatrack: {
            title: 'RegulaTrack | Architecture & Security — Igor Andrade',
            description:
                'Architecture, technical decisions, and security controls of RegulaTrack: Java 21 and Spring Boot REST API, Spring Security, JWT, PostgreSQL/Flyway, and AWS.',
            path: '/projetos/regulatrack',
        },
    },
    nav: [
        { label: 'About', fragment: 'sobre' },
        { label: 'Experience', fragment: 'experiencia' },
        { label: 'Studies', fragment: 'projetos' },
        { label: 'Security', fragment: 'seguranca' },
        { label: 'Technologies', fragment: 'tecnologias' },
        { label: 'Contact', fragment: 'contato' },
    ],
    about: [
        'I work mainly on backend development and maintaining live web systems, handling business rules, relational data modeling, and API-to-frontend integrations.',
        'A large part of my routine involves investigating issues reported by users, tracing database inconsistencies, and fixing bugs without breaking existing workflows.',
        'When building endpoints or deploying services on Linux and cloud, I enforce server-side input validation, per-operation permissions, and keep credentials out of the repository.',
    ],
    experience: [
        {
            period: 'December 2025 — present',
            role: 'Web Developer Analyst',
            organization: 'Assembleia Legislativa do Paraná (via Facilities)',
            summary:
                'Development and maintenance of administrative web systems using PHP, Laravel, React, Inertia, and PostgreSQL.',
            points: [
                'Building end-to-end features from frontend to database and gradually updating existing applications.',
                'Implementing server-side validation, authentication, authorization, and access permissions.',
                'Troubleshooting production errors, fixing PostgreSQL data inconsistencies, and maintaining PDF generation.',
                'Technical application analysis using Kali Linux and security tools.',
            ],
        },
        {
            period: 'January 2025 — December 2025',
            role: 'Field Technician',
            organization: 'As services',
            summary:
                'Maintenance of ATMs, smart safes, and banking systems, including fault diagnosis, system updates, and on-site technical support.',
            points: [
                'Maintenance of ATMs and smart safes.',
                'Diagnosis of hardware and software faults on the equipment.',
                'Application of updates and patches on banking systems.',
                'On-site technical support to keep the equipment operationally available.',
            ],
        },
        {
            period: 'January 2022 — November 2024',
            role: 'Full Stack Developer',
            organization: 'Apis Solutions',
            summary:
                'Development and maintenance of business web applications using PHP, Laravel, and MySQL.',
            points: [
                'Implementing features connecting user interfaces to backend business logic.',
                'Writing queries, persistence logic, and maintaining data in MySQL.',
            ],
        },
    ],
    credentials: [
        {
            title: 'Ethical Hacker',
            organization: 'Cisco Networking Academy',
            period: 'June 2026',
            href: 'https://www.credly.com/badges/2271ceb0-b06c-4f8c-bdb3-82bb8955e30a',
            linkLabel: 'View credential',
            note: 'Security assessment fundamentals and hands-on analysis in Kali Linux.',
        },
        {
            title: 'Introduction to Cybersecurity',
            organization: 'Cisco Networking Academy',
            period: 'June 15, 2025',
            href: 'https://www.credly.com/badges/a89c08a3-adf7-4b22-b316-104fc9b2f1bf',
            linkLabel: 'View credential',
            note: 'Cybersecurity fundamentals, common threats, and data protection.',
        },
    ],
    education: [
        {
            title: 'Analysis and Systems Development',
            description:
                'Software development, systems analysis, and databases.',
            organization: 'PUCPR — Pontifical Catholic University of Paraná',
            period: 'In progress',
            href: '',
            linkLabel: '',
        },
        {
            title: 'Full Stack Java',
            description:
                'Web development with Java, REST APIs, and data persistence.',
            organization: 'EBAC',
            period: 'July 2024 — October 2025',
            href: 'https://drive.google.com/file/d/1Ca7xHzrcTt5f3pLo9Sua1WgAHXBqRk9r/view',
            linkLabel: 'View certificate',
        },
        {
            title: 'AWS Educate — Emerging Talent Community',
            description:
                'Practical training program focused on core AWS cloud computing concepts.',
            organization: 'Amazon Web Services',
            period: 'November 2025',
            href: 'https://pages.awseducate.com/ETC_badge.html',
            linkLabel: 'View program',
        },
    ],
    projects: [
        {
            id: 'regulatrack',
            tier: 'featured',
            badge: 'Personal project · Case study',
            title: 'RegulaTrack',
            kicker: 'Regulatory management with Java 21, Spring Boot, Angular, and AWS',
            summary:
                'SaaS application I built to centralize companies, branches, licenses, and documents, decoupling the REST API from the frontend with per-operation access control.',
            problem:
                'Organize regulatory records and expiration dates while clearly defining who can read or update each entry.',
            contribution:
                'Modeled the PostgreSQL schema with Flyway (V1 to V8), built the Spring Boot REST API and Angular frontend, and deployed on AWS EC2/RDS behind an Nginx HTTPS proxy.',
            securityControls: [
                'Spring Security with JWT authentication validated on all protected routes.',
                'Authorization combining user roles with specific per-operation permissions.',
                'Token versioning to invalidate older sessions after a credential change.',
                'Expiring, single-use tokens for account recovery.',
                'DTO input validation, production secrets kept in environment variables outside Git, and reference rate-limiting config for login routes.',
            ],
            technologies: [
                'Java 21',
                'Spring Boot',
                'Spring Security',
                'JWT',
                'PostgreSQL',
                'Flyway',
                'Angular',
                'TypeScript',
                'OpenAPI',
                'AWS EC2',
                'AWS RDS',
                'Linux',
                'Nginx',
                'HTTPS/TLS',
            ],
            status: 'Live demo and Swagger/OpenAPI online.',
            casePath: '/projetos/regulatrack',
            links: [
                {
                    label: 'Read case study',
                    href: '/projetos/regulatrack',
                    internal: true,
                },
                {
                    label: 'Repository',
                    href: 'https://github.com/igor-andrade-dev/RegulaTrack',
                    internal: false,
                },
                {
                    label: 'Live demo',
                    href: 'https://regulatrack.duckdns.org',
                    internal: false,
                },
                {
                    label: 'Swagger/OpenAPI',
                    href: 'https://regulatrack-api.duckdns.org/swagger-ui/index.html',
                    internal: false,
                },
            ],
        },
        {
            id: 'processos',
            tier: 'production',
            badge: 'Professional experience',
            title: 'Administrative process management',
            kicker: 'System maintenance, state rules, and PDF generation',
            summary:
                'Ongoing maintenance and fixes for administrative web systems handling approval workflows and document generation.',
            problem:
                'Keep workflow states and permissions consistent while systems remain in daily use.',
            contribution:
                'Investigated inconsistent records in PostgreSQL, adjusted state-transition rules, permissions, and PDF generation flows.',
            technologies: ['PHP', 'Laravel', 'PostgreSQL', 'Eloquent'],
            status: 'Systems in active use.',
            links: [],
        },
        {
            id: 'clinico',
            tier: 'production',
            badge: 'Professional experience · Legacy',
            title: 'Clinical management system',
            kicker: 'Gradual modernization and PostgreSQL migrations',
            summary:
                'Incremental update of a legacy system covering insurance rules, procedures, payments, attendance, and patient history.',
            problem:
                'Reorganize modules and schema structure without losing business rules or historical records.',
            contribution:
                'Code restructuring in Laravel/Inertia, PostgreSQL migrations, and reviewing permission rules.',
            technologies: ['Laravel', 'PHP', 'React', 'Inertia', 'PostgreSQL'],
            status: 'Modernization in progress.',
            links: [],
        },
        {
            id: 'microservicos',
            tier: 'supporting',
            badge: 'Technical study',
            title: 'Microservices (Customer & Product)',
            kicker: 'Isolated Spring Boot APIs with Docker Compose',
            summary:
                'Study separating customer and product services, each with its own REST API, PostgreSQL database, and OpenAPI docs.',
            problem:
                'Allow each service to run and evolve with separate persistence.',
            contribution:
                'APIs built in Java 17/Spring Boot 3 and local orchestration via Docker Compose.',
            technologies: [
                'Java 17',
                'Spring Boot 3',
                'PostgreSQL',
                'Docker',
                'OpenAPI',
            ],
            status: 'Runs locally.',
            links: [
                {
                    label: 'Repository',
                    href: 'https://github.com/igor-andrade-dev/MicroServices',
                    internal: false,
                },
            ],
        },
        {
            id: 'autenticare',
            tier: 'supporting',
            badge: 'Technical study',
            title: 'Autenticare Web',
            kicker: 'JWT session inside HttpOnly cookies',
            summary:
                'App with registration, login, and protected routes built to keep session tokens inaccessible to browser scripts.',
            problem:
                'Reduce client-side exposure of session tokens during authentication.',
            contribution:
                'Express API with credential hashing, HttpOnly JWT cookies, and React integration.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT'],
            status: 'Frontend deployed.',
            links: [
                {
                    label: 'Repository',
                    href: 'https://github.com/igor-andrade-dev/Autenticare_Web',
                    internal: false,
                },
                {
                    label: 'Frontend',
                    href: 'https://igor-autenticare-web.vercel.app/',
                    internal: false,
                },
            ],
        },
        {
            id: 'momento',
            tier: 'supporting',
            badge: 'Personal project',
            title: 'Meu Momento',
            kicker: 'Mobile app with on-device storage',
            summary:
                'Journal and guided-break app without user accounts or server sync, keeping all data strictly on the device.',
            problem:
                'Support offline usage and privacy without relying on a backend.',
            contribution:
                'UI and audio features in React Native/Expo with Android builds via EAS Build.',
            technologies: ['React Native', 'Expo', 'TypeScript', 'EAS Build'],
            status: 'MVP in development.',
            links: [
                {
                    label: 'Privacy policy',
                    href: 'https://github.com/igor-andrade-dev/meu-momento-privacidade',
                    internal: false,
                },
            ],
        },
    ],
    stack: [
        {
            title: 'Backend & APIs',
            note: 'Business rules and services used at work and in projects.',
            items: [
                'Java 21',
                'Spring Boot',
                'Spring Security',
                'PHP',
                'Laravel',
                'REST APIs',
                'DTOs & Services',
                'Swagger / OpenAPI',
            ],
        },
        {
            title: 'Application Security',
            note: 'Code controls in projects/work and hands-on lab study.',
            items: [
                'OWASP Top 10 (study)',
                'JWT & session invalidation',
                'Roles & permissions',
                'Input validation',
                'Kali Linux',
                'Rate limiting',
                'Environment variables',
            ],
        },
        {
            title: 'Databases',
            note: 'Relational modeling, queries, and migrations.',
            items: [
                'PostgreSQL',
                'SQL',
                'Flyway',
                'Migrations',
                'MySQL',
                'Data integrity',
            ],
        },
        {
            title: 'Linux & Cloud',
            note: 'Server setup, reverse proxy, and RegulaTrack deployment.',
            items: [
                'Linux',
                'AWS EC2',
                'AWS RDS',
                'Nginx',
                'HTTPS / TLS',
                'Docker',
                'Git',
            ],
        },
        {
            title: 'Troubleshooting & Labs',
            note: 'Production debugging at work and CTF practice.',
            items: [
                'Production root-cause analysis',
                'HTTP inspection',
                'CTFs (Web, Forensics, Reversing)',
                'Python (scripting)',
                'Bash & curl',
            ],
        },
        {
            title: 'Frontend',
            note: 'Web interfaces connected to backend APIs.',
            items: ['Angular', 'TypeScript', 'React', 'Inertia', 'HTML & CSS'],
        },
    ],
    securityPillars: [
        {
            tag: 'Authorization',
            title: 'Permissions enforced on the server',
            description:
                'Role and per-operation permission checks in the API layer rather than relying on frontend route guards alone.',
        },
        {
            tag: 'Auth & Sessions',
            title: 'Sessions, tokens, and account recovery',
            description:
                'JWT with token versioning to end older sessions on credential updates, single-use recovery tokens, and HttpOnly cookies in web auth studies.',
        },
        {
            tag: 'Validation & APIs',
            title: 'Input validation and API responses',
            description:
                'DTO separation, input validation, error handling without leaking internal details, and checking response bodies beyond HTTP status codes.',
        },
        {
            tag: 'Infrastructure',
            title: 'Linux, HTTPS, and secret protection',
            description:
                'Nginx reverse proxy with TLS, credentials kept out of Git via environment variables, auth rate-limiting config, and analysis with Kali Linux.',
        },
    ],
    labs: [
        {
            name: 'API Security Lab',
            category: 'Lab · API Security & OWASP',
            objective:
                'Test how local APIs behave under invalid inputs, error conditions, and access rules.',
            method: 'Scripts comparing status codes, response payloads, and actual business-rule outcomes across test inputs.',
            tools: 'Bash, Python, and curl',
            learning:
                'Checking HTTP status codes alone is not enough; comparing response payloads against expected business rules shows where validation fails.',
            status: 'Public source on GitHub.',
            href: 'https://github.com/igor-andrade-dev/api-security-testing',
        },
        {
            name: 'GlacierCTF 2026',
            category: 'CTF · Web, Cryptography & Reverse Engineering',
            objective:
                'Practice vulnerability investigation across web, cryptography, and reverse engineering challenges.',
            method: 'Inspecting HTTP requests, headers, file-upload handling, and challenge artifacts with step-by-step writeups.',
            tools: 'Browser and HTTP request inspection',
            learning:
                'Many web bugs hide in edge cases of request handling and how uploaded files are processed on the server.',
            status: 'Writeups published.',
            href: 'https://github.com/igor-andrade-dev/ctf-writeups/tree/main/GlacierCTF-2026',
        },
        {
            name: 'SpookyCTF 2026',
            category: 'CTF · Forensics, Cryptography, Reversing & Web',
            objective:
                'Analyze network traffic, files, and binaries in investigative challenges.',
            method: 'Tracking evidence, testing hypotheses, and writing small Python scripts to extract or decode data.',
            tools: 'Python',
            learning:
                'Keeping evidence organized and automating repetitive decoding steps in Python avoids wasted effort during investigations.',
            status: 'Writeups published.',
            href: 'https://github.com/igor-andrade-dev/ctf-writeups/tree/main/SpookyCTF-2026',
        },
    ],
    flow: [
        {
            layer: 'Client',
            label: 'Angular',
            detail: 'SPA, route guards, and JWT interceptor',
            protocol: 'HTTPS',
        },
        {
            layer: 'Edge · EC2',
            label: 'Nginx',
            detail: 'Reverse proxy and TLS termination',
            protocol: 'Local HTTP',
            boundary: true,
        },
        {
            layer: 'Backend · EC2',
            label: 'Spring Boot',
            detail: 'Java 21, REST API, Spring Security & JWT',
            protocol: 'JDBC / SQL',
            boundary: true,
        },
        {
            layer: 'Data · AWS RDS',
            label: 'PostgreSQL',
            detail: 'Relational DB with Flyway migrations',
        },
    ],
    migrations: [
        'Companies and branches',
        'Licenses',
        'Users',
        'Permissions',
        'Email',
        'Account recovery tokens',
        'License documents',
        'Token version used to invalidate sessions',
    ],
    ui: {
        skip: 'Skip to content',
        wordmark: 'Backend · AppSec · Linux & Cloud',
        language: 'Language',
        menu: 'Menu',
        close: 'Close',
        navLabel: 'Portfolio sections',
        resume: 'Résumé',
        resumePt: 'Portuguese (PDF)',
        resumeEn: 'English (PDF)',
        viewExperience: 'View experience',
        viewStudies: 'View technical studies',
        downloadResume: 'Résumé (PDF)',
        contactCta: 'Contact',
        photoAlt: 'Portrait of Igor Andrade',
        aboutTitle: 'How I work',
        experienceTitle: 'Experience',
        experienceIntro:
            'Work across web development, maintaining live systems, troubleshooting issues, and technical analysis.',
        credentialsTitle: 'Credentials',
        educationTitle: 'Education',
        projectsTitle: 'Technical studies & systems',
        projectsIntro:
            'Systems maintained at work, my primary personal project (RegulaTrack), and technical study repositories.',
        productionTitle: 'Work systems',
        supportingTitle: 'Other projects & studies',
        problem: 'Problem',
        contribution: 'What I built',
        architectureLabel: 'Architecture flow',
        securityControlsLabel: 'Implemented security controls',
        state: 'Status',
        stackTitle: 'Technologies',
        stackIntro:
            'Tools and practices used across work, personal projects, and lab study.',
        securityTitle: 'Application security',
        securityBody: [
            'When building a feature, I handle security in code and configuration: who can call each endpoint, what gets validated on the server, and how sessions and secrets are stored.',
            'At work I use analysis tools in Kali Linux, and in personal study I practice with OWASP Top 10, local API testing, and CTF writeups on GitHub.',
        ],
        labsTitle: 'Labs & CTFs',
        labsIntro:
            'Practice in authorized environments and competitions, kept separate from work systems.',
        objective: 'Objective',
        investigation: 'How I investigated',
        tools: 'Tools',
        learning: 'Takeaway',
        openMaterial: 'View on GitHub',
        contactTitle: 'Contact',
        contactBody:
            'Open to opportunities in Backend Engineering, Application Security, and Security Engineering.',
        currentResume: 'Résumé in English',
        email: 'Email',
    },
    caseStudy: {
        back: 'Back to portfolio',
        badge: 'Personal project · Case study',
        lede: 'A platform I built to manage companies, branches, licenses, and documents with per-operation authorization and Linux/AWS deployment.',
        repo: 'Repository',
        demo: 'Live demo',
        problemTitle: 'Problem',
        problem:
            'When records and documents are scattered, tracking expiration dates and limiting who can read or update each entry becomes hard to control.',
        goalTitle: 'Goal',
        goal: 'Consolidate these workflows into a documented REST API with explicit permission rules, a versioned schema, and HTTPS deployment.',
        architectureTitle: 'Architecture & request flow',
        architecture:
            'The Angular interface talks to the Spring Boot REST API through an Nginx HTTPS reverse proxy. Business rules, permission checks, and PostgreSQL access stay in the backend.',
        authTitle: 'Authentication & access control',
        auth: [
            'Spring Security authenticates users and validates the JWT on every protected route, checking both the user role and the operation permission.',
            'Account recovery issues an expiring, single-use token, and credential updates increment a token version so older sessions are invalidated.',
        ],
        securityControlsTitle: 'Implemented security controls',
        securityControls: [
            'Server-side role and per-operation authorization on protected endpoints.',
            'Session invalidation via token versioning upon credential updates.',
            'Expiring, single-use account recovery tokens.',
            'Input validation through DTOs and standardized error responses.',
            'Production secrets passed via environment variables outside Git.',
            'Reference configuration in the repository for rate limiting authentication routes.',
        ],
        featuresTitle: 'Implemented scope',
        features: [
            'Company and branch records with links between them.',
            'License tracking across active, expiring, expired, and pending states.',
            'Documents attached to licenses.',
            'Users, roles, and permissions management.',
            'Dashboard with operational counts.',
            'Account recovery and OpenAPI/Swagger documentation.',
        ],
        databaseTitle: 'Database & migrations',
        database:
            'I modeled the schema in PostgreSQL and used Flyway to version each change, from the initial tables to token-version tracking.',
        infraTitle: 'Infrastructure & deployment',
        infra: [
            'The API runs as a Linux service on an AWS EC2 instance behind an Nginx HTTPS proxy, with PostgreSQL hosted on AWS RDS.',
            'Production keys and settings stay in server environment variables, decoupled from source control.',
        ],
        decisionsTitle: 'Technical decisions',
        decisions: [
            'Angular frontend and Spring Boot backend separated by a REST/OpenAPI contract.',
            'DTOs in the API so database entities are never exposed directly.',
            'Angular route guards and JWT interceptor for UI flow, keeping real enforcement in the backend.',
            'Per-operation permissions in addition to broad roles.',
            'Sensitive configuration kept out of Git.',
        ],
        learningTitle: 'What deployment taught me',
        learning: [
            'Running the application live showed how permission boundaries, schema migrations, and environment config directly affect day-to-day operation.',
            'Next steps include expanding automated tests, adding pagination to list endpoints, and improving logs and CI.',
        ],
        talk: 'Discuss this project',
    },
};
