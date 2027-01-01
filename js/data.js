// Content of the portfolio. Every metric comes from the project's README (measured, not estimated).
export const GH = 'https://github.com/Safa2025';

export const projects = [
  {
    id: 'network-automation-lab', year: 2027, featured: true, cat: ['network', 'devops', 'python'],
    name: 'Network Automation Lab',
    tags: ['Python', 'OSPF', 'Cisco IOS', 'Netmiko', 'Docker'],
    metric: { en: 'Failover in 0.13 s', fr: 'Bascule en 0,13 s' },
    en: 'Network automation as code: a YAML source of truth is validated, rendered to FRR and Cisco IOS configs, deployed, then tested (OSPF adjacencies, shortest path, link failover, configuration drift).',
    fr: 'Automatisation réseau « as code » : une source de vérité YAML est validée, transformée en configurations FRR et Cisco IOS, déployée puis testée (adjacences OSPF, plus court chemin, bascule de lien, dérive de configuration).',
    points: {
      en: ['22 tests incl. 4 on a live 3-router OSPF lab, 91 % coverage', 'Traffic rerouted in 0.13-0.27 s after a link failure', 'Integration tests run on every push in GitHub Actions'],
      fr: ['22 tests dont 4 sur un labo OSPF réel à 3 routeurs, couverture 91 %', 'Trafic redirigé en 0,13-0,27 s après une panne de lien', 'Tests d’intégration exécutés à chaque push dans GitHub Actions'],
    },
    repo: GH + '/network-automation-lab',
  },
  {
    id: 'ml-pipeline-end-to-end', year: 2027, featured: true, cat: ['data', 'python'],
    name: 'Nutri-Score ML Pipeline',
    tags: ['scikit-learn', 'MLflow', 'FastAPI', 'Streamlit'],
    metric: { en: 'Macro F1 0.907', fr: 'F1 macro 0,907' },
    en: 'End-to-end machine learning on 98,868 Open Food Facts products: extraction, cleaning, model comparison tracked in MLflow, inference API and dashboard. Combines my nutrition degree with data science.',
    fr: 'Machine learning de bout en bout sur 98 868 produits Open Food Facts : extraction, nettoyage, comparaison de modèles suivie dans MLflow, API d’inférence et dashboard. Relie ma licence en nutrition à la data science.',
    points: {
      en: ['HistGradientBoosting: 92.5 % accuracy, macro F1 0.907 (baseline 0.088)', '98.3 % of predictions exact or within one grade', '4 models compared with 5-fold cross-validation'],
      fr: ['HistGradientBoosting : 92,5 % d’exactitude, F1 macro 0,907 (baseline 0,088)', '98,3 % des prédictions exactes ou à une note près', '4 modèles comparés en validation croisée à 5 plis'],
    },
    repo: GH + '/ml-pipeline-end-to-end', image: 'assets/projects/ml-pipeline-end-to-end.png',
  },
  {
    id: 'rag-domain-assistant', year: 2027, featured: true, cat: ['data', 'network', 'python'],
    name: 'RAG Network Assistant',
    tags: ['RAG', 'Qdrant', 'Embeddings', 'FastAPI'],
    metric: { en: 'MRR 0.862', fr: 'MRR 0,862' },
    en: 'AI assistant that answers questions on networking RFCs (OSPF, BGP, TCP, DHCP...) and cites the exact section. Chunking and hybrid retrieval were chosen from a measured evaluation.',
    fr: 'Assistant IA qui répond aux questions sur les RFC réseau (OSPF, BGP, TCP, DHCP...) en citant la section exacte. Le découpage et la recherche hybride ont été choisis à partir d’une évaluation mesurée.',
    points: {
      en: ['Hit@3 0.921 and MRR 0.862 on 38 labelled questions', 'Section-aware chunking beats fixed windows with every retriever', 'Works without an API key (extractive mode) or with Gemini'],
      fr: ['Hit@3 0,921 et MRR 0,862 sur 38 questions annotées', 'Le découpage par sections bat les fenêtres fixes avec tous les retrievers', 'Fonctionne sans clé d’API (mode extractif) ou avec Gemini'],
    },
    repo: GH + '/rag-domain-assistant', image: 'assets/projects/rag-domain-assistant.png',
  },
  {
    id: 'pharma-shop-api', year: 2027, featured: true, cat: ['backend', 'python'],
    name: 'Pharma Shop API',
    tags: ['FastAPI', 'PostgreSQL', 'Alembic', 'Stripe'],
    metric: { en: '0 oversell / 50 concurrent', fr: '0 survente / 50 simultanées' },
    en: 'E-commerce backend for an online para-pharmacy: catalogue, stock, cart, coupons, orders and Stripe payments (test mode), with prescription checks and migrations.',
    fr: 'Backend e-commerce pour une parapharmacie en ligne : catalogue, stock, panier, coupons, commandes et paiements Stripe (mode test), avec contrôle des ordonnances et migrations.',
    points: {
      en: ['50 concurrent checkouts on 10 units: 10 accepted, 40 refused, stock 0', 'Found and fixed a stale-read overselling bug with a load test', '20 tests, 92 % coverage, idempotent Stripe webhooks'],
      fr: ['50 commandes simultanées sur 10 unités : 10 acceptées, 40 refusées, stock 0', 'Bug de survente détecté par un test de charge, puis corrigé', '20 tests, couverture 92 %, webhooks Stripe idempotents'],
    },
    repo: GH + '/pharma-shop-api', image: 'assets/projects/pharma-shop-api.png',
  },
  {
    id: 'auth-from-scratch', year: 2027, featured: true, cat: ['backend', 'security', 'python'],
    name: 'Auth From Scratch',
    tags: ['FastAPI', 'JWT', 'Argon2id', 'RBAC'],
    metric: { en: '13 security tests', fr: '13 tests de sécurité' },
    en: 'Authentication service built without an auth framework: Argon2id, short-lived JWT, rotating refresh tokens with reuse detection, RBAC, rate limiting and brute-force lockout.',
    fr: 'Service d’authentification sans framework dédié : Argon2id, JWT courts, refresh tokens rotatifs avec détection de réutilisation, RBAC, limitation de débit et verrouillage anti brute-force.',
    points: {
      en: ['19 tests incl. 13 attack scenarios (forged JWT, alg none, token replay...)', 'Constant-time login: no user enumeration', '92 % coverage, bandit security rules: 0 issues'],
      fr: ['19 tests dont 13 scénarios d’attaque (JWT forgé, alg none, rejeu de token...)', 'Connexion à temps constant : pas d’énumération des comptes', 'Couverture 92 %, règles de sécurité bandit : 0 alerte'],
    },
    repo: GH + '/auth-from-scratch', image: 'assets/projects/auth-from-scratch.png',
  },
  {
    id: 'live-whiteboard', year: 2027, featured: true, cat: ['web', 'realtime'],
    name: 'Live Whiteboard',
    tags: ['Node.js', 'WebSocket', 'Canvas'],
    metric: { en: '2.6 ms broadcast p50', fr: 'Diffusion 2,6 ms p50' },
    en: 'Real-time collaborative whiteboard: rooms from a shared link, live cursors, history replay for late joiners, automatic reconnection and per-connection rate limiting.',
    fr: 'Tableau blanc collaboratif en temps réel : salles par lien partagé, curseurs en direct, historique rejoué pour les retardataires, reconnexion automatique et limitation de débit par connexion.',
    points: {
      en: ['50 clients, 9,800 deliveries: p50 2.6 ms, p99 6.5 ms', '15 tests on real WebSocket connections, 94 % coverage', 'Strict message validation and Content-Security-Policy'],
      fr: ['50 clients, 9 800 messages livrés : p50 2,6 ms, p99 6,5 ms', '15 tests sur de vraies connexions WebSocket, couverture 94 %', 'Validation stricte des messages et Content-Security-Policy'],
    },
    repo: GH + '/live-whiteboard', image: 'assets/projects/live-whiteboard.png',
  },
  {
    id: 'zabbix-monitoring-stack', year: 2026, cat: ['network', 'devops'],
    name: 'Zabbix Monitoring Stack',
    tags: ['Zabbix 7', 'Grafana', 'PostgreSQL', 'SNMP'],
    metric: { en: 'Inspired by my STB internship', fr: 'Inspiré de mon stage STB' },
    en: 'Ready-to-use infrastructure and network monitoring stack with Zabbix 7.0 LTS, PostgreSQL, Agent 2 and Grafana, plus an SNMP guide for switches and routers.',
    fr: 'Stack de supervision réseau et infrastructure prête à l’emploi : Zabbix 7.0 LTS, PostgreSQL, Agent 2 et Grafana, avec un guide SNMP pour switches et routeurs.',
    points: {
      en: ['One-command deployment with Docker Compose', 'Provisioned Grafana data source', 'CI validates the Compose configuration'],
      fr: ['Déploiement en une commande avec Docker Compose', 'Source de données Grafana provisionnée', 'La CI valide la configuration Compose'],
    },
    repo: GH + '/zabbix-monitoring-stack',
  },
  {
    id: 'taskflow', year: 2026, cat: ['backend', 'web', 'devops'],
    name: 'TaskFlow (API + Angular)',
    tags: ['Spring Boot', 'Angular', 'Docker', 'CI'],
    metric: { en: 'Live demo', fr: 'Démo en ligne' },
    en: 'Task management REST API in Spring Boot with an Angular Kanban dashboard deployed automatically to GitHub Pages.',
    fr: 'API REST de gestion de tâches en Spring Boot avec un tableau Kanban Angular déployé automatiquement sur GitHub Pages.',
    points: {
      en: ['JPA, validation, pagination, JaCoCo coverage', 'Angular 22 with signals and demo mode', 'GitHub Actions CI and Pages deployment'],
      fr: ['JPA, validation, pagination, couverture JaCoCo', 'Angular 22 avec signals et mode démo', 'CI GitHub Actions et déploiement Pages'],
    },
    repo: GH + '/taskflow-api', demo: 'https://safa2025.github.io/taskflow-web/', image: 'assets/projects/taskflow.png',
  },
  {
    id: 'devops-gestion-projets', year: 2026, cat: ['devops', 'backend'],
    name: 'Project Management App - CI/CD',
    tags: ['Spring Boot', 'Jenkins', 'SonarQube', 'Kubernetes'],
    metric: { en: 'Full pipeline', fr: 'Pipeline complet' },
    en: 'Project management application delivered through a complete pipeline: build, tests, quality analysis, Docker images on Docker Hub and Kubernetes manifests.',
    fr: 'Application de gestion de projets livrée par un pipeline complet : build, tests, analyse qualité, images Docker sur Docker Hub et manifestes Kubernetes.',
    points: {
      en: ['Jenkins and SonarQube pipelines', 'Docker images published to Docker Hub', 'Kubernetes deployment and monitoring'],
      fr: ['Pipelines Jenkins et SonarQube', 'Images Docker publiées sur Docker Hub', 'Déploiement Kubernetes et supervision'],
    },
    repo: GH + '/DevOps-AppGestionDesProjets',
  },
  {
    id: 'mountaincar', year: 2026, cat: ['data', 'python'],
    name: 'MountainCar Q-Learning',
    tags: ['Python', 'Gymnasium', 'RL'],
    metric: { en: 'Reinforcement learning', fr: 'Apprentissage par renforcement' },
    en: 'Tabular Q-Learning agent that learns to solve the MountainCar environment, with tests, training curves, a report and a 3D simulation.',
    fr: 'Agent Q-Learning tabulaire qui apprend à résoudre l’environnement MountainCar, avec tests, courbes d’apprentissage, rapport et simulation 3D.',
    points: {
      en: ['Gymnasium 1.4 environment', 'Experiments and analysis in notebooks', 'Automated tests'],
      fr: ['Environnement Gymnasium 1.4', 'Expériences et analyse dans des notebooks', 'Tests automatisés'],
    },
    repo: GH + '/MachineLearing-Mountaincar-Qlearning',
  },
  {
    id: 'autoloc', year: 2026, cat: ['backend'],
    name: 'AutoLoc - Car Rental',
    tags: ['Spring Boot', 'JPA', 'AOP'],
    metric: { en: 'JPQL + AOP', fr: 'JPQL + AOP' },
    en: 'Car rental case study: entity relationships, JPQL queries, AOP logging, DTOs and test coverage with JaCoCo.',
    fr: 'Étude de cas de location de voitures : relations entre entités, requêtes JPQL, journalisation AOP, DTO et couverture de tests JaCoCo.',
    points: {
      en: ['Spring Data JPA relationships', 'Aspect-oriented logging', 'JaCoCo coverage report'],
      fr: ['Relations Spring Data JPA', 'Journalisation orientée aspect', 'Rapport de couverture JaCoCo'],
    },
    repo: GH + '/autoloc',
  },
  {
    id: 'xr-classroom', year: 2026, cat: ['xr'],
    name: 'XR Classroom',
    tags: ['Unity', 'C#', 'XR Toolkit'],
    metric: { en: 'In progress', fr: 'En cours' },
    en: 'Virtual reality classroom prototype built with Unity XR: interactive objects, sockets, UI panels and user-centred design iterations.',
    fr: 'Prototype de salle de classe en réalité virtuelle avec Unity XR : objets interactifs, sockets, panneaux d’interface et itérations centrées utilisateur.',
    points: {
      en: ['Unity XR Interaction Toolkit', 'Design Thinking iterations', 'Presented to my professor'],
      fr: ['Unity XR Interaction Toolkit', 'Itérations Design Thinking', 'Présenté à mon professeur'],
    },
  },
];

export const filters = [
  ['all', { en: 'All', fr: 'Tous' }],
  ['network', { en: 'Network', fr: 'Réseau' }],
  ['devops', { en: 'DevOps', fr: 'DevOps' }],
  ['backend', { en: 'Backend', fr: 'Backend' }],
  ['data', { en: 'Data & AI', fr: 'Data & IA' }],
  ['security', { en: 'Security', fr: 'Sécurité' }],
  ['web', { en: 'Web & real-time', fr: 'Web & temps réel' }],
];

// Skill graph: nodes grouped by domain, links = used together in a project
export const skills = {
  groups: {
    network: { en: 'Networks', fr: 'Réseaux' },
    devops: { en: 'DevOps & Cloud', fr: 'DevOps & Cloud' },
    backend: { en: 'Backend', fr: 'Backend' },
    data: { en: 'Data & AI', fr: 'Data & IA' },
    web: { en: 'Front-end', fr: 'Front-end' },
    human: { en: 'Business & people', fr: 'Métier & humain' },
  },
  nodes: [
    ['Cisco', 'network'], ['OSPF', 'network'], ['GNS3', 'network'], ['Zabbix', 'network'], ['SNMP', 'network'], ['Linux', 'network'],
    ['Docker', 'devops'], ['Kubernetes', 'devops'], ['Jenkins', 'devops'], ['GitHub Actions', 'devops'], ['Azure', 'devops'], ['SonarQube', 'devops'],
    ['Java', 'backend'], ['Spring Boot', 'backend'], ['Python', 'backend'], ['FastAPI', 'backend'], ['SQL / PL-SQL', 'backend'], ['PostgreSQL', 'backend'],
    ['scikit-learn', 'data'], ['MLflow', 'data'], ['RAG', 'data'], ['Pandas', 'data'],
    ['Angular', 'web'], ['TypeScript', 'web'], ['WebSocket', 'web'], ['Figma', 'web'],
    ['Nutrition', 'human'], ['Quality analysis', 'human'], ['Team leadership', 'human'], ['Customer experience', 'human'],
  ],
  links: [
    ['Cisco', 'OSPF'], ['OSPF', 'GNS3'], ['Cisco', 'GNS3'], ['Zabbix', 'SNMP'], ['SNMP', 'Cisco'], ['Zabbix', 'Linux'], ['Linux', 'Docker'],
    ['OSPF', 'Python'], ['Python', 'Docker'], ['Docker', 'Kubernetes'], ['Jenkins', 'SonarQube'], ['Jenkins', 'Docker'], ['GitHub Actions', 'Docker'],
    ['Java', 'Spring Boot'], ['Spring Boot', 'Jenkins'], ['Spring Boot', 'Angular'], ['Angular', 'TypeScript'], ['Python', 'FastAPI'],
    ['FastAPI', 'PostgreSQL'], ['SQL / PL-SQL', 'PostgreSQL'], ['Python', 'scikit-learn'], ['scikit-learn', 'MLflow'], ['Pandas', 'scikit-learn'],
    ['FastAPI', 'RAG'], ['RAG', 'Python'], ['WebSocket', 'TypeScript'], ['Figma', 'Angular'], ['Kubernetes', 'Azure'], ['Zabbix', 'Docker'],
    ['Nutrition', 'scikit-learn'], ['Nutrition', 'FastAPI'], ['Quality analysis', 'SonarQube'], ['Quality analysis', 'Team leadership'],
    ['Team leadership', 'Customer experience'], ['Customer experience', 'Figma'], ['Quality analysis', 'Pandas'],
  ],
};
