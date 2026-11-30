/**
 * Conteúdo do portfólio. O português é o padrão; o inglês fica em site.en.ts.
 */
export const siteUrl = 'https://www.igorandrade.dev.br';

export interface ContentLink {
    label: string;
    href: string;
    internal: boolean;
}

export type ProjectTier = 'featured' | 'production' | 'supporting';

export interface ArchitectureNode {
    layer: string;
    label: string;
    detail: string;
    protocol?: string;
    boundary?: boolean;
}

export interface PortfolioContent {
    name: string;
    role: string;
    impact: string;
    heroDescription: string;
    email: string;
    links: {
        linkedin: string;
        github: string;
        devto: string;
        resumePt: string;
        resumeEn: string;
        photo: string;
        regulatrackRepo: string;
        regulatrackApp: string;
        regulatrackApi: string;
        ctfWriteups: string;
        apiSecurity: string;
        meuMomentoPrivacy: string;
        certificate: string;
    };
    seo: {
        home: { title: string; description: string; path: string };
        regulatrack: { title: string; description: string; path: string };
    };
    nav: { label: string; fragment: string }[];
    about: string[];
    experience: {
        period: string;
        role: string;
        organization: string;
        summary: string;
        points: string[];
    }[];
    education: {
        description: string;
        title: string;
        organization: string;
        period: string;
        href: string;
        linkLabel: string;
    }[];
    credentials: {
        title: string;
        organization: string;
        period: string;
        href: string;
        linkLabel: string;
        note: string;
    }[];
    projects: {
        id: string;
        tier: ProjectTier;
        badge: string;
        title: string;
        kicker: string;
        summary: string;
        problem: string;
        contribution: string;
        securityControls?: string[];
        technologies: string[];
        status: string;
        casePath?: string;
        links: ContentLink[];
    }[];
    stack: { title: string; note: string; items: string[] }[];
    securityPillars: {
        tag: string;
        title: string;
        description: string;
    }[];
    labs: {
        name: string;
        category: string;
        objective: string;
        method: string;
        tools: string;
        learning: string;
        status: string;
        href: string;
    }[];
    flow: ArchitectureNode[];
    migrations: string[];
    ui: {
        skip: string;
        wordmark: string;
        language: string;
        menu: string;
        close: string;
        navLabel: string;
        resume: string;
        resumePt: string;
        resumeEn: string;
        viewExperience: string;
        viewStudies: string;
        downloadResume: string;
        contactCta: string;
        photoAlt: string;
        aboutTitle: string;
        experienceTitle: string;
        experienceIntro: string;
        credentialsTitle: string;
        educationTitle: string;
        projectsTitle: string;
        projectsIntro: string;
        productionTitle: string;
        supportingTitle: string;
        problem: string;
        contribution: string;
        architectureLabel: string;
        securityControlsLabel: string;
        state: string;
        stackTitle: string;
        stackIntro: string;
        securityTitle: string;
        securityBody: string[];
        labsTitle: string;
        labsIntro: string;
        objective: string;
        investigation: string;
        tools: string;
        learning: string;
        openMaterial: string;
        contactTitle: string;
        contactBody: string;
        currentResume: string;
        email: string;
    };
    caseStudy: {
        back: string;
        badge: string;
        lede: string;
        repo: string;
        demo: string;
        problemTitle: string;
        problem: string;
        goalTitle: string;
        goal: string;
        architectureTitle: string;
        architecture: string;
        authTitle: string;
        auth: string[];
        securityControlsTitle: string;
        securityControls: string[];
        featuresTitle: string;
        features: string[];
        databaseTitle: string;
        database: string;
        infraTitle: string;
        infra: string[];
        decisionsTitle: string;
        decisions: string[];
        learningTitle: string;
        learning: string[];
        talk: string;
    };
}

export const sitePt: PortfolioContent = {
    name: 'Igor Andrade',
    role: 'Desenvolvedor de Software · Backend, Application Security & Cloud',
    heroDescription:
        'Desenvolvo e mantenho sistemas web, trabalhando principalmente no backend com regras de negócio, bancos de dados relacionais, permissões de acesso, ambiente Linux/AWS e investigação de falhas.',
    impact: 'Desenvolvimento backend, investigação de falhas e segurança aplicada no código.',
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
            title: 'Igor Andrade | Desenvolvedor de Software — Backend, Application Security e Cloud',
            description:
                'Experiência profissional como Desenvolvedor de Software em sistemas web, backend, segurança de aplicações, Linux e AWS.',
            path: '/',
        },
        regulatrack: {
            title: 'RegulaTrack | Arquitetura e segurança — Igor Andrade',
            description:
                'Arquitetura, decisões técnicas e controles de segurança do RegulaTrack: API REST em Java 21 e Spring Boot, Spring Security, JWT, PostgreSQL/Flyway e AWS.',
            path: '/projetos/regulatrack',
        },
    },
    nav: [
        { label: 'Sobre', fragment: 'sobre' },
        { label: 'Experiência', fragment: 'experiencia' },
        { label: 'Estudos', fragment: 'projetos' },
        { label: 'Segurança', fragment: 'seguranca' },
        { label: 'Tecnologias', fragment: 'tecnologias' },
        { label: 'Contato', fragment: 'contato' },
    ],
    about: [
        'Trabalho principalmente no backend e na manutenção de sistemas web já em uso, cuidando de regras de negócio, modelagem relacional e integração entre APIs e interfaces.',
        'Boa parte da minha rotina envolve investigar falhas reportadas pelos usuários, rastrear inconsistências no banco de dados e corrigir o problema sem quebrar fluxos que já funcionam.',
        'Ao projetar endpoints ou subir serviços em Linux e nuvem, trato validação de entradas no servidor, permissões por operação e isolamento de credenciais fora do código.',
    ],
    experience: [
        {
            period: 'Dezembro de 2025 — atual',
            role: 'Analista Desenvolvedor Web',
            organization: 'Assembleia Legislativa do Paraná (via Facilities)',
            summary:
                'Desenvolvimento e manutenção de sistemas web administrativos com PHP, Laravel, React, Inertia e PostgreSQL.',
            points: [
                'Evolução de funcionalidades do frontend ao banco de dados e atualização gradual de aplicações existentes.',
                'Implementação de validações no servidor, autenticação, autorização e permissões de acesso.',
                'Investigação de erros em produção, correção de inconsistências no PostgreSQL e manutenção de geração de PDFs.',
                'Análise técnica de aplicações usando Kali Linux e ferramentas de segurança.',
            ],
        },
        {
            period: 'Janeiro de 2025 — Dezembro de 2025',
            role: 'Técnico de Campo',
            organization: 'As serviços',
            summary:
                'Manutenção de ATMs, cofres inteligentes e sistemas bancários, com diagnóstico de falhas, atualizações de sistema e atendimento técnico em campo.',
            points: [
                'Manutenção de caixas eletrônicos (ATMs) e cofres inteligentes.',
                'Diagnóstico de falhas de hardware e software nos equipamentos.',
                'Aplicação de atualizações e patches nos sistemas bancários.',
                'Atendimento técnico em campo para manter a disponibilidade operacional dos equipamentos.',
            ],
        },
        {
            period: 'Janeiro de 2022 — Novembro de 2024',
            role: 'Desenvolvedor Full Stack',
            organization: 'Apis Solutions',
            summary:
                'Desenvolvimento e manutenção de aplicações web de negócio com PHP, Laravel e MySQL.',
            points: [
                'Implementação de funcionalidades ligando interfaces de usuário às regras de negócio no backend.',
                'Consultas, persistência e manutenção de dados no MySQL.',
            ],
        },
    ],
    credentials: [
        {
            title: 'Ethical Hacker',
            organization: 'Cisco Networking Academy',
            period: 'Junho de 2026',
            href: 'https://www.credly.com/badges/2271ceb0-b06c-4f8c-bdb3-82bb8955e30a',
            linkLabel: 'Ver credencial',
            note: 'Fundamentos de avaliação de segurança e análise prática em Kali Linux.',
        },
        {
            title: 'Introduction to Cybersecurity',
            organization: 'Cisco Networking Academy',
            period: '15 de junho de 2025',
            href: 'https://www.credly.com/badges/a89c08a3-adf7-4b22-b316-104fc9b2f1bf',
            linkLabel: 'Ver credencial',
            note: 'Fundamentos de cibersegurança, ameaças comuns e proteção de dados.',
        },
    ],
    education: [
        {
            title: 'Análise e Desenvolvimento de Sistemas',
            description:
                'Desenvolvimento de software, análise de sistemas e bancos de dados.',
            organization: 'PUCPR — Pontifícia Universidade Católica do Paraná',
            period: 'Em andamento',
            href: '',
            linkLabel: '',
        },
        {
            title: 'Full Stack Java',
            description:
                'Desenvolvimento web com Java, APIs REST e persistência de dados.',
            organization: 'EBAC',
            period: 'Julho de 2024 — Outubro de 2025',
            href: 'https://drive.google.com/file/d/1Ca7xHzrcTt5f3pLo9Sua1WgAHXBqRk9r/view',
            linkLabel: 'Ver certificado',
        },
        {
            title: 'AWS Educate — Emerging Talent Community',
            description:
                'Programa de formação prática em fundamentos de computação em nuvem AWS.',
            organization: 'Amazon Web Services',
            period: 'Novembro de 2025',
            href: 'https://pages.awseducate.com/ETC_badge.html',
            linkLabel: 'Ver programa',
        },
    ],
    projects: [
        {
            id: 'regulatrack',
            tier: 'featured',
            badge: 'Projeto autoral · Estudo de caso',
            title: 'RegulaTrack',
            kicker: 'Gestão regulatória com Java 21, Spring Boot, Angular e AWS',
            summary:
                'Aplicação SaaS que desenvolvi para centralizar empresas, filiais, licenças e documentos, separando API REST e frontend com controle de acesso por operação.',
            problem:
                'Organizar cadastros regulatórios e prazos de vencimento definindo com clareza quem pode consultar ou alterar cada registro.',
            contribution:
                'Modelei o banco PostgreSQL com Flyway (V1 a V8), desenvolvi a API REST em Spring Boot e a interface em Angular, e configurei o deploy na AWS EC2/RDS com proxy Nginx e HTTPS.',
            securityControls: [
                'Spring Security com autenticação JWT validada em todas as rotas protegidas.',
                'Autorização combinando papel do usuário e permissão específica por operação.',
                'Versionamento de token para invalidar sessões antigas após troca de senha.',
                'Token temporário de uso único para recuperação de acesso.',
                'Validação via DTOs, segredos em variáveis de ambiente fora do Git e configuração de referência para rate limiting no login.',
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
            status: 'Demonstração e Swagger/OpenAPI no ar.',
            casePath: '/projetos/regulatrack',
            links: [
                {
                    label: 'Ver estudo de caso',
                    href: '/projetos/regulatrack',
                    internal: true,
                },
                {
                    label: 'Repositório',
                    href: 'https://github.com/igor-andrade-dev/RegulaTrack',
                    internal: false,
                },
                {
                    label: 'Demonstração',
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
            badge: 'Experiência profissional',
            title: 'Gestão de processos administrativos',
            kicker: 'Manutenção de sistemas, regras de estado e geração de PDFs',
            summary:
                'Manutenção e ajustes em sistemas web usados no dia a dia administrativo, lidando com fluxos de aprovação e emissão de documentos.',
            problem:
                'Manter estados de tramitação e permissões consistentes enquanto os sistemas continuam sendo usados normalmente.',
            contribution:
                'Investiguei registros inconsistentes no PostgreSQL, ajustei regras de transição de estado, permissões e fluxos de geração de PDFs.',
            technologies: ['PHP', 'Laravel', 'PostgreSQL', 'Eloquent'],
            status: 'Sistemas em uso.',
            links: [],
        },
        {
            id: 'clinico',
            tier: 'production',
            badge: 'Experiência profissional · Legado',
            title: 'Sistema de gestão clínica',
            kicker: 'Modernização gradual e migração no PostgreSQL',
            summary:
                'Atualização gradual de um sistema legado com módulos de convênios, procedimentos, pagamentos, frequências e anamnese.',
            problem:
                'Reorganizar módulos e estrutura de banco sem perder regras de negócio e dados históricos já em operação.',
            contribution:
                'Reorganização de código em Laravel/Inertia, criação de migrations no PostgreSQL e revisão das regras de permissão.',
            technologies: ['Laravel', 'PHP', 'React', 'Inertia', 'PostgreSQL'],
            status: 'Modernização em andamento.',
            links: [],
        },
        {
            id: 'microservicos',
            tier: 'supporting',
            badge: 'Estudo técnico',
            title: 'Microserviços (Customer & Product)',
            kicker: 'APIs Spring Boot isoladas com Docker Compose',
            summary:
                'Estudo de separação entre serviços de clientes e produtos, cada um com API REST, banco PostgreSQL próprio e OpenAPI.',
            problem:
                'Permitir que cada serviço rode e evolua com persistência separada.',
            contribution:
                'APIs em Java 17/Spring Boot 3 e subida do ambiente local via Docker Compose.',
            technologies: [
                'Java 17',
                'Spring Boot 3',
                'PostgreSQL',
                'Docker',
                'OpenAPI',
            ],
            status: 'Execução local.',
            links: [
                {
                    label: 'Repositório',
                    href: 'https://github.com/igor-andrade-dev/MicroServices',
                    internal: false,
                },
            ],
        },
        {
            id: 'autenticare',
            tier: 'supporting',
            badge: 'Estudo técnico',
            title: 'Autenticare Web',
            kicker: 'Sessão com JWT em cookie HttpOnly',
            summary:
                'Aplicação com cadastro, login e rotas protegidas feita para estudar armazenamento de token fora do acesso de scripts no navegador.',
            problem:
                'Reduzir a exposição do token de sessão no cliente durante a autenticação.',
            contribution:
                'API Express com hash de senha, JWT em cookie HttpOnly e integração com React.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT'],
            status: 'Frontend publicado.',
            links: [
                {
                    label: 'Repositório',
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
            badge: 'Projeto pessoal',
            title: 'Meu Momento',
            kicker: 'Aplicativo mobile com armazenamento local',
            summary:
                'Aplicativo de diário e pausas guiadas sem conta ou sincronização em servidor, mantendo os dados apenas no aparelho.',
            problem:
                'Permitir uso offline e privacidade sem depender de backend.',
            contribution:
                'Interface e áudio em React Native/Expo com build Android via EAS Build.',
            technologies: ['React Native', 'Expo', 'TypeScript', 'EAS Build'],
            status: 'MVP em desenvolvimento.',
            links: [
                {
                    label: 'Política de privacidade',
                    href: 'https://github.com/igor-andrade-dev/meu-momento-privacidade',
                    internal: false,
                },
            ],
        },
    ],
    stack: [
        {
            title: 'Backend e APIs',
            note: 'Regras de negócio e serviços aplicados no trabalho e em projetos.',
            items: [
                'Java 21',
                'Spring Boot',
                'Spring Security',
                'PHP',
                'Laravel',
                'APIs REST',
                'DTOs e Services',
                'Swagger / OpenAPI',
            ],
        },
        {
            title: 'Segurança de aplicações',
            note: 'Controles em código no trabalho/projetos e estudo em laboratório.',
            items: [
                'OWASP Top 10 (estudo)',
                'JWT e invalidação de sessão',
                'Papéis e permissões',
                'Validação de entradas',
                'Kali Linux',
                'Rate limiting',
                'Variáveis de ambiente',
            ],
        },
        {
            title: 'Bancos de dados',
            note: 'Modelagem relacional, consultas e migrações.',
            items: [
                'PostgreSQL',
                'SQL',
                'Flyway',
                'Migrations',
                'MySQL',
                'Integridade de dados',
            ],
        },
        {
            title: 'Linux e Cloud',
            note: 'Configuração de servidor, proxy reverso e deploy do RegulaTrack.',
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
            title: 'Investigação e laboratórios',
            note: 'Depuração de falhas no trabalho e prática em CTFs.',
            items: [
                'Análise de falhas em produção',
                'Inspeção HTTP',
                'CTFs (Web, Forense, Reversa)',
                'Python (scripts)',
                'Bash e curl',
            ],
        },
        {
            title: 'Frontend',
            note: 'Interfaces web ligadas às APIs.',
            items: ['Angular', 'TypeScript', 'React', 'Inertia', 'HTML e CSS'],
        },
    ],
    securityPillars: [
        {
            tag: 'Autorização',
            title: 'Permissões checadas no servidor',
            description:
                'Verificação de papel e permissão por operação na API, sem confiar apenas em rotas ou bloqueios escondidos no frontend.',
        },
        {
            tag: 'Autenticação e sessão',
            title: 'Sessões, tokens e recuperação de acesso',
            description:
                'Uso de JWT com versão de token para encerrar sessões antigas na troca de senha, tokens de recuperação de uso único e cookies HttpOnly em estudos web.',
        },
        {
            tag: 'Validação e APIs',
            title: 'Validação de entradas e respostas de API',
            description:
                'Separação por DTOs, validação de entrada, tratamento de erros sem expor detalhes internos e checagem do corpo das respostas além do status HTTP.',
        },
        {
            tag: 'Infraestrutura',
            title: 'Linux, HTTPS e proteção de segredos',
            description:
                'Proxy reverso Nginx com TLS, credenciais fora do repositório via variáveis de ambiente, rate limiting em autenticação e análise com Kali Linux.',
        },
    ],
    labs: [
        {
            name: 'Laboratório de Segurança de APIs',
            category: 'Laboratório · Segurança de APIs e OWASP',
            objective:
                'Testar como APIs locais reagem a entradas inválidas, tratamento de erro e regras de acesso.',
            method: 'Scripts comparando status code, corpo da resposta e comportamento real da regra de negócio para diferentes entradas.',
            tools: 'Bash, Python e curl',
            learning:
                'Ver só o código de status HTTP não basta; comparar o payload da resposta com a regra esperada mostra onde a validação falhou.',
            status: 'Código público no GitHub.',
            href: 'https://github.com/igor-andrade-dev/api-security-testing',
        },
        {
            name: 'GlacierCTF 2026',
            category: 'CTF · Web, Criptografia e Engenharia Reversa',
            objective:
                'Praticar investigação de vulnerabilidades em desafios web, criptografia e engenharia reversa.',
            method: 'Análise de requisições HTTP, cabeçalhos, envio de arquivos e artefatos dos desafios, com registro do passo a passo.',
            tools: 'Navegador e análise de requisições HTTP',
            learning:
                'Grande parte das falhas web aparece em detalhes do tratamento de requisições e na forma como arquivos enviados são processados.',
            status: 'Writeups publicados.',
            href: 'https://github.com/igor-andrade-dev/ctf-writeups/tree/main/GlacierCTF-2026',
        },
        {
            name: 'SpookyCTF 2026',
            category: 'CTF · Forense, Criptografia, Reversa e Web',
            objective:
                'Análise de tráfego de rede, arquivos e binários em desafios de investigação.',
            method: 'Organização de evidências, teste de hipóteses e scripts simples em Python para extrair ou decodificar dados.',
            tools: 'Python',
            learning:
                'Manter as evidências organizadas e automatizar tarefas repetitivas com Python evita retrabalho durante a investigação.',
            status: 'Writeups publicados.',
            href: 'https://github.com/igor-andrade-dev/ctf-writeups/tree/main/SpookyCTF-2026',
        },
    ],
    flow: [
        {
            layer: 'Cliente',
            label: 'Angular',
            detail: 'SPA, route guards e interceptor JWT',
            protocol: 'HTTPS',
        },
        {
            layer: 'Borda · EC2',
            label: 'Nginx',
            detail: 'Proxy reverso e terminação TLS',
            protocol: 'HTTP local',
            boundary: true,
        },
        {
            layer: 'Backend · EC2',
            label: 'Spring Boot',
            detail: 'Java 21, API REST, Spring Security e JWT',
            protocol: 'JDBC / SQL',
            boundary: true,
        },
        {
            layer: 'Dados · AWS RDS',
            label: 'PostgreSQL',
            detail: 'Banco relacional com migrações Flyway',
        },
    ],
    migrations: [
        'Empresas e filiais',
        'Licenças',
        'Usuários',
        'Permissões',
        'E-mail',
        'Tokens de recuperação de senha',
        'Documentos de licença',
        'Versão de token para invalidar sessões',
    ],
    ui: {
        skip: 'Ir para o conteúdo',
        wordmark: 'Backend · AppSec · Linux & Cloud',
        language: 'Idioma',
        menu: 'Menu',
        close: 'Fechar',
        navLabel: 'Seções do portfólio',
        resume: 'Currículo',
        resumePt: 'Português (PDF)',
        resumeEn: 'Inglês (PDF)',
        viewExperience: 'Ver experiência',
        viewStudies: 'Ver estudos técnicos',
        downloadResume: 'Currículo (PDF)',
        contactCta: 'Contato',
        photoAlt: 'Retrato de Igor Andrade',
        aboutTitle: 'Como trabalho',
        experienceTitle: 'Experiência',
        experienceIntro:
            'Atuação no desenvolvimento e na manutenção de sistemas web em uso, investigação de falhas e análise técnica.',
        credentialsTitle: 'Credenciais',
        educationTitle: 'Formação',
        projectsTitle: 'Estudos técnicos e sistemas',
        projectsIntro:
            'Sistemas mantidos na experiência profissional, meu projeto autoral mais completo (RegulaTrack) e estudos técnicos.',
        productionTitle: 'Sistemas do trabalho',
        supportingTitle: 'Outros projetos e estudos',
        problem: 'Problema',
        contribution: 'O que implementei',
        architectureLabel: 'Fluxo de arquitetura',
        securityControlsLabel: 'Controles de segurança implementados',
        state: 'Situação',
        stackTitle: 'Tecnologias',
        stackIntro:
            'Ferramentas que utilizo no trabalho, em projetos próprios e em estudos de laboratório.',
        securityTitle: 'Segurança de aplicações',
        securityBody: [
            'Ao construir uma funcionalidade, trato segurança no código e na configuração: quem pode chamar cada endpoint, o que é validado no servidor e como sessões e segredos são guardados.',
            'No trabalho uso ferramentas de análise em Kali Linux, e em estudos próprios pratico com o OWASP Top 10, testes locais de APIs e desafios CTF documentados no GitHub.',
        ],
        labsTitle: 'Laboratórios e CTFs',
        labsIntro:
            'Prática em ambientes autorizados e competições, separada dos sistemas do trabalho.',
        objective: 'Objetivo',
        investigation: 'Como investiguei',
        tools: 'Ferramentas',
        learning: 'O que aprendi',
        openMaterial: 'Ver material no GitHub',
        contactTitle: 'Contato',
        contactBody:
            'Aberto a oportunidades nas áreas de Backend, Application Security e Security Engineering.',
        currentResume: 'Currículo em português',
        email: 'E-mail',
    },
    caseStudy: {
        back: 'Voltar para o portfólio',
        badge: 'Projeto autoral · Estudo de caso',
        lede: 'Plataforma que construí para gerenciar empresas, filiais, licenças e documentos, aplicando autorização por operação e deploy em Linux na AWS.',
        repo: 'Repositório',
        demo: 'Demonstração',
        problemTitle: 'Problema',
        problem:
            'Quando cadastros e documentos ficam espalhados, acompanhar vencimentos e limitar quem pode consultar ou alterar cada registro fica difícil de controlar.',
        goalTitle: 'Objetivo',
        goal: 'Reunir esses fluxos em uma API REST documentada, com regras de permissão explícitas, banco versionado e publicação com HTTPS.',
        architectureTitle: 'Arquitetura e fluxo da requisição',
        architecture:
            'A interface Angular conversa com a API REST em Spring Boot através do Nginx com HTTPS. A API concentra as regras de negócio, a checagem de permissões e o acesso ao PostgreSQL.',
        authTitle: 'Autenticação e controle de acesso',
        auth: [
            'O Spring Security autentica o usuário e valida o token JWT em cada rota protegida, verificando o papel e a permissão específica da operação.',
            'A recuperação de acesso gera um token temporário de uso único, e a troca de senha incrementa a versão de token para encerrar sessões anteriores.',
        ],
        securityControlsTitle: 'Controles de segurança implementados',
        securityControls: [
            'Autorização no servidor por papel e por operação em cada endpoint protegido.',
            'Invalidação de sessões antigas via versão de token ao alterar credenciais.',
            'Tokens temporários de uso único para recuperação de acesso.',
            'Validação de entradas por DTOs e respostas de erro padronizadas.',
            'Segredos de produção passados por variáveis de ambiente fora do Git.',
            'Configuração de referência no repositório para limitar requisições nas rotas de autenticação.',
        ],
        featuresTitle: 'O que foi implementado',
        features: [
            'Cadastro de empresas e filiais com vínculo entre elas.',
            'Controle de licenças nos estados ativa, a vencer, vencida e pendente.',
            'Anexo e gestão de documentos vinculados às licenças.',
            'Cadastro de usuários, papéis e permissões.',
            'Painel com totais operacionais.',
            'Recuperação de acesso e documentação OpenAPI/Swagger.',
        ],
        databaseTitle: 'Banco de dados e migrações',
        database:
            'Modelei o banco em PostgreSQL e usei o Flyway para versionar cada alteração de esquema, desde as tabelas iniciais até o controle de versão de token.',
        infraTitle: 'Infraestrutura e deploy',
        infra: [
            'A API roda como serviço Linux em uma instância AWS EC2, com Nginx fazendo proxy reverso HTTPS, e o PostgreSQL fica no AWS RDS.',
            'As chaves e configurações de produção ficam em variáveis de ambiente no servidor, sem passar pelo repositório.',
        ],
        decisionsTitle: 'Decisões técnicas',
        decisions: [
            'Frontend Angular e backend Spring Boot separados por contrato REST/OpenAPI.',
            'Uso de DTOs na API para não expor entidades do banco diretamente.',
            'Route guards e interceptor JWT no Angular apenas para fluxo de tela, mantendo a validação real no backend.',
            'Permissão por operação além do papel geral.',
            'Configurações sensíveis mantidas fora do Git.',
        ],
        learningTitle: 'O que o deploy trouxe de aprendizado',
        learning: [
            'Subir e manter a aplicação no ar mostrou na prática como decisões de permissão, migração de banco e configuração de ambiente impactam a operação.',
            'Como evolução, pretendo ampliar os testes automatizados, adicionar paginação nas listagens e melhorar logs e integração contínua.',
        ],
        talk: 'Conversar sobre o projeto',
    },
};
