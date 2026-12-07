/**
 * i18n dictionary and language switcher.
 * Every translatable element declares a `data-i18n` key; `setLanguage()`
 * swaps text content and persists the choice in localStorage.
 */
const translations = {
  pt: {
    'meta.title': 'Filipe Pacheco — Desenvolvedor Mobile & Full Stack',
    'nav.about': 'Sobre',
    'nav.skills': 'Habilidades',
    'nav.experience': 'Experiência',
    'nav.projects': 'Projetos',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',

    'hero.greeting': 'Olá, eu sou',
    'hero.role': 'Desenvolvedor Mobile & Full Stack',
    'hero.tagline':
      'Construo aplicativos iOS/multiplataforma com React Native e TypeScript, integro e desenvolvo APIs REST/BFF e garanto qualidade com testes automatizados e engenharia assistida por IA.',
    'hero.cta.contact': 'Fale comigo',
    'hero.cta.cv': 'Baixar currículo',
    'hero.location': 'Eusébio, Ceará — Brasil',

    'about.title': 'Sobre mim',
    'about.p1':
      'Sou Desenvolvedor Mobile e Full Stack com foco em aplicativos iOS/multiplataforma em React Native (Expo) e TypeScript, integração com APIs REST (OpenAPI, TanStack Query), desenvolvimento de endpoints em Elixir/Phoenix e PostgreSQL e testes automatizados (Jest, Playwright, Storybook/Vitest e Maestro).',
    'about.p2':
      'Sou pós-graduado em Análise de Dados e Inteligência Artificial pela CESAR School e utilizo diariamente Claude Code e Claude empresarial no ciclo de desenvolvimento, testes e revisões. Meu perfil é analítico, disciplinado e voltado para decisões baseadas em evidências.',
    'about.p3':
      'Tenho fluência em inglês e experiência real de trabalho em ambientes internacionais — já colaborei com profissionais da China, Índia, Trinidad e Tobago e Estados Unidos, incluindo a representação de empresa na IAAPA Expo em Orlando (EUA).',
    'about.highlight1.title': 'Perfil analítico',
    'about.highlight1.text':
      'Atenção a detalhes, decisões racionais baseadas em evidências e cuidado na análise de cenários.',
    'about.highlight2.title': 'Autodisciplina e resiliência',
    'about.highlight2.text':
      'Organização, constância e estabilidade emocional para entregar com qualidade, mesmo sob pressão.',
    'about.highlight3.title': 'Colaboração internacional',
    'about.highlight3.text':
      'Inglês fluente e vivência diária de conversação com times da China, Índia, Trinidad e Tobago e EUA.',

    'skills.title': 'Habilidades',
    'skills.tech.title': 'Técnicas',
    'skills.mobile': 'Mobile & iOS',
    'skills.frontend': 'Frontend & UI',
    'skills.backend': 'Backend & APIs',
    'skills.testing': 'Testes & Qualidade',
    'skills.data': 'Dados & IA',
    'skills.devops': 'Ferramentas & Fluxo',
    'skills.soft.title': 'Interpessoais',
    'skills.soft.1.title': 'Resolução de problemas',
    'skills.soft.1.text': 'Entendo o problema antes da solução — analiso cenários, avalio evidências e proponho o caminho de maior valor.',
    'skills.soft.2.title': 'Comunicação em inglês',
    'skills.soft.2.text': 'Fluência e prática diária de conversação em ambientes de trabalho multiculturais.',
    'skills.soft.3.title': 'Autodisciplina',
    'skills.soft.3.text': 'Organização, autocontrole e foco: qualidades confirmadas em avaliação comportamental (BIG 5).',
    'skills.soft.4.title': 'Iniciativa individual',
    'skills.soft.4.text': 'Autonomia para assumir responsabilidades e conduzir tarefas de ponta a ponta sem supervisão constante.',
    'skills.soft.5.title': 'Estabilidade emocional',
    'skills.soft.5.text': 'Calma e consistência sob pressão — decisões deliberadas, não impulsivas.',
    'skills.soft.6.title': 'Colaboração',
    'skills.soft.6.text': 'Perfil colaborativo: gosto de compartilhar contexto, revisar código e crescer junto com o time.',

    'experience.title': 'Experiência profissional',
    'experience.current': 'Atual',
    'exp.audo2.role': 'Desenvolvedor Full Stack & Mobile',
    'exp.audo2.company': 'AUDO — Tecnologia e Saúde',
    'exp.audo2.period': 'Fev 2025 — Presente',
    'exp.audo2.d1': 'App iOS e multiplataforma de saúde digital em React Native (Expo), React 19 e TypeScript, incluindo builds iOS no Xcode, integração com Apple HealthKit, Zustand, manutenção de SDK e implementação de interfaces do Figma.',
    'exp.audo2.d2': 'Integração frontend/backend com APIs REST tipadas (OpenAPI e TanStack Query), tratamento de conflitos (If-Match) e desenvolvimento de endpoints REST/BFF em Elixir/Phoenix e PostgreSQL (plataforma integrada a HL7 FHIR), com agregação/projeção de dados, ajustes em workers e testes em ExUnit.',
    'exp.audo2.d3': 'Testes automatizados e documentação: Jest, stories e validação com Storybook + Vitest, fluxos E2E com Playwright (CI no GitHub Actions) e Maestro (iOS), além de autoria de ADR, colaboração no guia de testes e regras de teste para Claude Code.',
    'exp.audo2.d4': 'Uso diário de Claude Code e Claude empresarial para acelerar entregas, testes e revisões; contribuições em monorepo TypeScript/Bun interno de mapeamento de produto.',
    'exp.audo1.role': 'Estagiário de Desenvolvimento Backend',
    'exp.audo1.company': 'AUDO — Tecnologia e Saúde',
    'exp.audo1.period': 'Ago 2024 — Fev 2025',
    'exp.audo1.d1': 'Desenvolvimento backend com Elixir/Phoenix e PostgreSQL.',
    'exp.audo1.d2': 'Apoio à implementação de funcionalidades, modelagem de dados, integração de APIs REST e correções na plataforma de saúde.',
    'exp.blog.role': 'Desenvolvedor Frontend Web',
    'exp.blog.company': 'Blog do Bernardino',
    'exp.blog.period': 'Abr 2020 — Abr 2021',
    'exp.blog.d1': 'Desenvolvimento de website com HTML, CSS e Angular Material.',
    'exp.mm.role': 'Organização de Dados & Eventos',
    'exp.mm.company': 'MasterMind Entretenimento — São Paulo',
    'exp.mm.period': 'Set 2019 — Abr 2020',
    'exp.mm.d1': 'Gestão de bases de dados de clientes e colaboradores; estruturas em MySQL Server.',
    'exp.mm.d2': 'Organização e participação em eventos por todo o Brasil.',
    'exp.mm.d3': 'Representante internacional da empresa na IAAPA Expo em Orlando, EUA (72h).',

    'projects.title': 'Projetos em destaque',
    'proj.helpflow.title': 'HelpFlow AI',
    'proj.helpflow.text':
      'Solução de triagem automática de chamados de help desk desenvolvida como projeto integrador na CESAR School. Orquestra Python, Google Gemini API e Supabase (PostgreSQL) para classificar chamados em texto livre por categoria e urgência, persistir resultados e mensurar acurácia frente a um gabarito.',
    'proj.helpflow.tag': 'Pós-graduação · CESAR School',
    'proj.helpflow.link': 'Ver no GitHub →',
    'proj.tindoria.title': 'Tindoria',
    'proj.tindoria.text':
      'Plataforma que conecta estudantes a professores particulares, desenvolvida durante a graduação. Participei da arquitetura, do desenvolvimento e da integração dos módulos da aplicação.',
    'proj.tindoria.tag': 'Projeto acadêmico',
    'proj.health.title': 'Audo',
    'proj.health.text':
      'Plataforma de saúde digital da Audo que aproxima médicos e pacientes. Atuo no app iOS/multiplataforma em React Native (Apple HealthKit, Xcode, OpenAPI, TanStack Query), em testes automatizados (Jest, Storybook, Playwright, Maestro) e em endpoints REST/BFF em Elixir/Phoenix. Detalhes do produto sob confidencialidade.',
    'proj.health.tag': 'Profissional',

    'education.title': 'Formação e certificações',
    'edu.cesar.degree': 'Pós-graduação em Análise de Dados e Inteligência Artificial',
    'edu.cesar.school': 'CESAR School',
    'edu.cesar.period': 'Jan 2025 — Mar 2026 (concluída)',
    'edu.unifor.degree': 'Análise e Desenvolvimento de Sistemas',
    'edu.unifor.school': 'Universidade de Fortaleza (UNIFOR)',
    'edu.unifor.period': 'Fev 2022 — Jul 2024',
    'edu.unopar.degree': 'Ciências Aeronáuticas',
    'edu.unopar.school': 'Universidade Norte do Paraná (UNOPAR)',
    'edu.unopar.period': 'Jul 2012 — Jul 2015',
    'cert.title': 'Certificações',
    'cert.agile.name': 'Agile Explorer — IBM',
    'cert.agile.detail':
      'Convidado por um professor da graduação a realizar o curso; concluído com louvor (25h, jun/2023).',
    'cert.intl.name': 'Representante Internacional — MasterMind',
    'cert.intl.detail': 'Representação da empresa em eventos corporativos e palestras em Orlando, EUA (72h, nov/2019).',

    'intl.title': 'Experiência internacional',
    'intl.text':
      'Inglês fluente com prática diária de conversação em ambiente profissional. Experiência de colaboração com profissionais de:',
    'intl.china': 'China',
    'intl.india': 'Índia',
    'intl.tt': 'Trinidad e Tobago',
    'intl.usa': 'Estados Unidos',

    'contact.title': 'Vamos conversar?',
    'contact.text':
      'Estou sempre aberto a novos desafios, projetos e boas conversas sobre tecnologia.',
    'contact.email': 'E-mail',
    'contact.cv.title': 'Currículo',
    'contact.cv.pt': 'Português (PDF)',
    'contact.cv.en': 'Inglês (PDF)',

    'footer.text': 'Desenvolvido com dedicação por Filipe Pacheco.',
  },

  en: {
    'meta.title': 'Filipe Pacheco — Mobile & Full Stack Developer',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    'hero.greeting': "Hi, I'm",
    'hero.role': 'Mobile & Full Stack Developer',
    'hero.tagline':
      'I build iOS & cross-platform apps with React Native and TypeScript, integrate and develop REST/BFF APIs, and ensure quality through automated testing and AI-assisted engineering.',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.cv': 'Download resume',
    'hero.location': 'Eusébio, Ceará — Brazil',

    'about.title': 'About me',
    'about.p1':
      'I am a Mobile and Full Stack Developer focused on iOS & cross-platform apps in React Native (Expo) and TypeScript, REST API integration (OpenAPI, TanStack Query), backend endpoints in Elixir/Phoenix and PostgreSQL, and automated testing (Jest, Playwright, Storybook/Vitest and Maestro).',
    'about.p2':
      'I hold a Postgraduate Degree in Data Analysis and Artificial Intelligence (CESAR School) and use Claude Code and Claude for Enterprise daily across development, testing and code reviews. My profile is analytical, disciplined and grounded in evidence-based decisions.',
    'about.p3':
      'I am fluent in English with real experience working in international environments — I have collaborated with professionals from China, India, Trinidad and Tobago and the United States, including representing a company at the IAAPA Expo in Orlando (USA).',
    'about.highlight1.title': 'Analytical profile',
    'about.highlight1.text':
      'Attention to detail, rational evidence-based decisions and careful scenario analysis.',
    'about.highlight2.title': 'Self-discipline & resilience',
    'about.highlight2.text':
      'Organization, consistency and emotional stability to deliver with quality, even under pressure.',
    'about.highlight3.title': 'International collaboration',
    'about.highlight3.text':
      'Fluent English and daily conversational practice with teams from China, India, Trinidad and Tobago and the USA.',

    'skills.title': 'Skills',
    'skills.tech.title': 'Technical',
    'skills.mobile': 'Mobile & iOS',
    'skills.frontend': 'Frontend & UI',
    'skills.backend': 'Backend & APIs',
    'skills.testing': 'Testing & Quality',
    'skills.data': 'Data & AI',
    'skills.devops': 'Tools & Workflow',
    'skills.soft.title': 'Interpersonal',
    'skills.soft.1.title': 'Problem solving',
    'skills.soft.1.text': 'I understand the problem before the solution — analyzing scenarios, weighing evidence and proposing the highest-value path.',
    'skills.soft.2.title': 'English communication',
    'skills.soft.2.text': 'Fluency and daily conversational practice in multicultural work environments.',
    'skills.soft.3.title': 'Self-discipline',
    'skills.soft.3.text': 'Organization, self-control and focus: strengths confirmed by a BIG 5 behavioral assessment.',
    'skills.soft.4.title': 'Individual initiative',
    'skills.soft.4.text': 'Autonomy to take ownership and drive tasks end to end without constant supervision.',
    'skills.soft.5.title': 'Emotional stability',
    'skills.soft.5.text': 'Calm and consistent under pressure — deliberate decisions, never impulsive ones.',
    'skills.soft.6.title': 'Collaboration',
    'skills.soft.6.text': 'Collaborative by nature: I enjoy sharing context, reviewing code and growing together with the team.',

    'experience.title': 'Professional experience',
    'experience.current': 'Current',
    'exp.audo2.role': 'Full Stack & Mobile Developer',
    'exp.audo2.company': 'AUDO — Tecnologia e Saúde',
    'exp.audo2.period': 'Feb 2025 — Present',
    'exp.audo2.d1': 'iOS & cross-platform digital health app in React Native (Expo), React 19 and TypeScript, including iOS builds in Xcode, Apple HealthKit integration, Zustand, SDK maintenance and Figma UI implementation.',
    'exp.audo2.d2': 'Frontend/backend integration with typed REST APIs (OpenAPI and TanStack Query), concurrency handling (If-Match), and development of REST/BFF endpoints in Elixir/Phoenix and PostgreSQL (platform integrated with HL7 FHIR), including data aggregation/projections, worker fixes and ExUnit tests.',
    'exp.audo2.d3': 'Automated testing & documentation: Jest, stories and browser validation with Storybook + Vitest, E2E suites with Playwright (GitHub Actions CI) and Maestro (iOS), plus ADR authorship, testing guide collaboration and testing rules for Claude Code.',
    'exp.audo2.d4': 'Daily use of Claude Code and Claude for Enterprise to accelerate delivery, testing and reviews; contributions to an internal TypeScript/Bun product mapping monorepo.',
    'exp.audo1.role': 'Backend Development Intern',
    'exp.audo1.company': 'AUDO — Tecnologia e Saúde',
    'exp.audo1.period': 'Aug 2024 — Feb 2025',
    'exp.audo1.d1': 'Backend development with Elixir/Phoenix and PostgreSQL.',
    'exp.audo1.d2': 'Supported feature implementation, data modeling, REST API integrations and bug fixes on the healthcare platform.',
    'exp.blog.role': 'Frontend Web Developer',
    'exp.blog.company': 'Blog do Bernardino',
    'exp.blog.period': 'Apr 2020 — Apr 2021',
    'exp.blog.d1': 'Website development with HTML, CSS and Angular Material.',
    'exp.mm.role': 'Data Organization & Events',
    'exp.mm.company': 'MasterMind Entretenimento — São Paulo',
    'exp.mm.period': 'Sep 2019 — Apr 2020',
    'exp.mm.d1': 'Managed customer and employee databases; implemented structures in MySQL Server.',
    'exp.mm.d2': 'Organized and took part in events across Brazil.',
    'exp.mm.d3': 'International company representative at the IAAPA Expo in Orlando, USA (72h).',

    'projects.title': 'Featured projects',
    'proj.helpflow.title': 'HelpFlow AI',
    'proj.helpflow.text':
      'Automated help desk ticket triage built as a capstone project at CESAR School. Combines Python, Google Gemini API and Supabase (PostgreSQL) to classify free-text support tickets by category and urgency, persist results and benchmark accuracy against ground truth.',
    'proj.helpflow.tag': 'Postgraduate · CESAR School',
    'proj.helpflow.link': 'View on GitHub →',
    'proj.tindoria.title': 'Tindoria',
    'proj.tindoria.text':
      'A platform connecting students with private tutors, built during my degree. I worked on the architecture, development and integration of the application modules.',
    'proj.tindoria.tag': 'Academic project',
    'proj.health.title': 'Audo',
    'proj.health.text':
      "Audo's digital health platform connecting doctors and patients. I work on the iOS/cross-platform React Native app (Apple HealthKit, Xcode, OpenAPI, TanStack Query), automated tests (Jest, Storybook, Playwright, Maestro) and REST/BFF endpoints in Elixir/Phoenix. Product details under NDA.",
    'proj.health.tag': 'Professional',

    'education.title': 'Education & certifications',
    'edu.cesar.degree': 'Postgraduate Degree in Data Analysis and Artificial Intelligence',
    'edu.cesar.school': 'CESAR School',
    'edu.cesar.period': 'Jan 2025 — Mar 2026 (completed)',
    'edu.unifor.degree': 'Systems Analysis and Development',
    'edu.unifor.school': 'University of Fortaleza (UNIFOR)',
    'edu.unifor.period': 'Feb 2022 — Jul 2024',
    'edu.unopar.degree': 'Aeronautical Sciences',
    'edu.unopar.school': 'University of Northern Paraná (UNOPAR)',
    'edu.unopar.period': 'Jul 2012 — Jul 2015',
    'cert.title': 'Certifications',
    'cert.agile.name': 'Agile Explorer — IBM',
    'cert.agile.detail':
      'Invited by a university professor to take the course; completed with honors (25h, Jun 2023).',
    'cert.intl.name': 'International Representative — MasterMind',
    'cert.intl.detail': 'Represented the company at corporate events and lectures in Orlando, USA (72h, Nov 2019).',

    'intl.title': 'International experience',
    'intl.text':
      'Fluent English with daily conversational practice in professional settings. Experience collaborating with professionals from:',
    'intl.china': 'China',
    'intl.india': 'India',
    'intl.tt': 'Trinidad and Tobago',
    'intl.usa': 'United States',

    'contact.title': "Let's talk?",
    'contact.text':
      'I am always open to new challenges, projects and good conversations about technology.',
    'contact.email': 'Email',
    'contact.cv.title': 'Resume',
    'contact.cv.pt': 'Portuguese (PDF)',
    'contact.cv.en': 'English (PDF)',

    'footer.text': 'Crafted with dedication by Filipe Pacheco.',
  },
};

const LANG_STORAGE_KEY = 'portfolio-lang';

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = dict['meta.title'];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  const browser = navigator.language && navigator.language.startsWith('pt') ? 'pt' : 'en';
  setLanguage(saved || browser);
}
