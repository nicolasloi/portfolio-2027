// context: 'Marvelous Digital' for agency work, 'Freelance' for work done on my own.
// All the copy of the site, in both languages. This is the only file to edit to change a text.

export const site = {
  url: 'https://nicolasloison.ch',
  name: 'Nicolas Loison',
  email: 'contact@nicolasloison.ch',
  linkedin: 'https://www.linkedin.com/in/nicolas-loison/',
  github: 'https://github.com/nicolasloi',
  // Self-hosted, cookieless analytics. siteId is the ID shown in Matomo → Administration → Websites.
  matomo: { url: 'https://stats.nicolasloison.ch/', siteId: '1' },
};

export type Lang = 'fr' | 'en';

type Project = { name: string; color: string; context: string; text: string; stack: string; url: string; visitLabel: string };

const projects = {
  ecole42: { name: 'École 42', color: '#7dffc0', stack: 'Laravel · Filament', url: 'https://42lausanne.ch' },
  lavey: { name: 'Bains de Lavey', color: '#ffb347', stack: 'Bedrock · PHP', url: 'https://www.bains-lavey.ch' },
  swisswine: { name: 'Swiss Wine', color: '#ff7d9c', stack: 'Nuxt · Strapi', url: 'https://swisswine.com' },
  opera: { name: 'Opéra de Lausanne', color: '#c3a6ff', stack: 'WordPress', url: 'https://www.opera-lausanne.ch' },
  csem: { name: 'CSEM', color: '#f2e44e', stack: 'Nuxt · Prismic', url: 'https://www.csem.ch' },
};

export const content = {
  fr: {
    path: '/',
    locale: 'fr_CH',
    htmlLang: 'fr-CH',
    title: 'Nicolas Loison · Développeur web fullstack à Lausanne',
    description:
      'Développeur web fullstack à Lausanne. Je crée et je fais évoluer des sites et des applications sur mesure avec Laravel, Nuxt, Next.js et WordPress. Disponible pour de nouveaux projets.',
    skip: 'Aller au contenu',
    home: 'Nicolas Loison, accueil',
    nav: { label: 'Navigation principale', work: 'Projets', about: 'À propos', contact: 'Contact', lang: 'Langue' },
    hero: {
      h1: 'Nicolas Loison, développeur web fullstack à Lausanne',
      pitch: ['Développeur web ', 'fullstack', ' à Lausanne. Je crée des sites et des applications sur mesure, et je fais évoluer ceux qui existent déjà.'],
      cta: 'Me contacter',
      available: 'Disponible',
      place: 'Lausanne, Suisse',
    },
    marquee: ['Sites sur mesure', 'Applications web', 'Backend', 'Maintenance', 'SEO', 'Performance'],
    work: {
      title: 'Projets',
      count: '05 · Sélection',
      visit: 'Visiter',
      items: [
        { ...projects.ecole42, context: 'Marvelous Digital', text: "Les trois sites de l'école de code 42 en Suisse : 42 Lausanne, 42 Zurich et 42 Switzerland. La formation, les candidatures, les événements et l'offre pour les entreprises.", visitLabel: 'Visiter le site de 42 Lausanne' },
        { ...projects.lavey, context: 'Marvelous Digital', text: "Le site des Bains de Lavey, l'eau thermale la plus chaude de Suisse : les bains, le Grand Hôtel, l'espace wellness et les restaurants. En français, anglais et allemand.", visitLabel: 'Visiter le site des Bains de Lavey' },
        { ...projects.swisswine, context: 'Marvelous Digital', text: 'La vitrine des vins suisses : les six régions viticoles, les cépages, les vigneronnes et vignerons, et des cartes interactives pour explorer le vignoble.', visitLabel: 'Visiter le site Swiss Wine' },
        { ...projects.opera, context: 'Marvelous Digital', text: "Le site de l'Opéra de Lausanne, institution culturelle de la ville depuis 1871 : la saison en cours, la billetterie en ligne et la médiation culturelle.", visitLabel: "Visiter le site de l'Opéra de Lausanne" },
        { ...projects.csem, context: 'Marvelous Digital', text: "Le site du CSEM, centre suisse d'innovation technologique : son expertise, ses programmes de recherche, ses actualités et ses offres d'emploi. En trois langues.", visitLabel: 'Visiter le site du CSEM' },
      ] as Project[],
    },
    about: {
      title: 'À propos',
      place: 'Lausanne',
      statement: "Du backend à l'interface, je m'occupe de tout.",
      paragraphs: [
        'Je suis Nicolas Loison, développeur web fullstack aux alentours de Lausanne. Je conçois et je développe des sites et des applications métier, backend compris, avec les outils adaptés à chaque projet.',
        "Je reprends aussi des sites existants : maintenance, nouvelles fonctionnalités, performance et référencement (SEO). Je travaille avec des entreprises et des institutions de toute la Suisse romande.",
      ],
      services: { title: 'Ce que je fais', items: ['Création de sites', 'Applications sur mesure', 'Maintenance et évolutions', 'SEO et performance'] },
    },
    contact: {
      title: 'Contact',
      lead: 'Un site à créer, une application à faire évoluer, un coup de main sur un projet ? Écris-moi.',
      cta: 'Écris-moi',
      ctaLabel: 'Écris-moi à',
      copy: 'Copier',
      copied: 'Copié ✓',
    },
    footer: { rights: '© 2026 Nicolas Loison', before: "Zone d'atterrissage ↓", after: 'Message bien arrivé ✦', top: 'Retour en haut ↑', write: 'Écrire', browse: 'Parcourir', follow: 'Suivre', newTab: '(nouvel onglet)' },
    legal: {
      path: '/mentions-legales/',
      title: 'Mentions légales et confidentialité',
      description: 'Mentions légales et politique de confidentialité du site de Nicolas Loison, développeur web à Lausanne : éditeur, hébergement, données personnelles et cookies.',
      updated: 'Dernière mise à jour : décembre 2026',
      back: "Retour à l'accueil",
      sections: [
        { title: 'Éditeur du site', text: ['Ce site est édité par Nicolas Loison, développeur web, Lausanne, Suisse.', 'Contact : contact@nicolasloison.ch'] },
        { title: 'Hébergement', text: ['Le site est hébergé en Suisse par Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (Genève).'] },
        { title: 'Données personnelles', text: ["Ce site n'a ni formulaire, ni compte utilisateur, ni lettre d'information. Je ne collecte aucune donnée personnelle à votre insu.", "Si vous m'écrivez par e-mail, j'utilise votre adresse et votre message uniquement pour vous répondre. Je ne les transmets à personne.", "Comme tout hébergeur, Infomaniak enregistre des journaux techniques (adresse IP, date, page demandée) pour assurer la sécurité et le bon fonctionnement du service."] },
        { title: 'Cookies et statistiques', text: ["Ce site ne dépose aucun cookie et n'utilise aucun traceur publicitaire.", "Pour savoir combien de personnes le visitent, j'utilise Matomo, un outil de mesure d'audience installé sur mon propre hébergement en Suisse. Il fonctionne sans cookie, les adresses IP sont anonymisées et les statistiques ne sont transmises à personne.","Les polices et les scripts sont servis depuis ce site : votre navigateur ne contacte aucun service tiers en le visitant."] },
        { title: 'Liens externes', text: ["Les liens vers les sites de mes clients, vers GitHub et vers LinkedIn mènent à des services qui appliquent leur propre politique de confidentialité."] },
        { title: 'Propriété intellectuelle', text: ["Les textes, le design et le code de ce site m'appartiennent. Les noms et les sites des projets présentés appartiennent à leurs propriétaires respectifs."] },
        { title: 'Vos droits', text: ["Conformément à la loi fédérale sur la protection des données (LPD), vous pouvez demander l'accès, la rectification ou la suppression des données qui vous concernent en m'écrivant à contact@nicolasloison.ch."] },
      ],
    },
    notFound: { title: 'Page introuvable', text: "Cette page n'existe pas ou a été déplacée.", back: "Retour à l'accueil" },
    jobTitle: 'Développeur web fullstack',
  },
  en: {
    path: '/en/',
    locale: 'en_US',
    htmlLang: 'en',
    title: 'Nicolas Loison · Fullstack web developer in Lausanne',
    description:
      'Fullstack web developer based in Lausanne, Switzerland. I build and maintain custom websites and web applications with Laravel, Nuxt, Next.js and WordPress. Available for new projects.',
    skip: 'Skip to content',
    home: 'Nicolas Loison, home',
    nav: { label: 'Main navigation', work: 'Work', about: 'About', contact: 'Contact', lang: 'Language' },
    hero: {
      h1: 'Nicolas Loison, fullstack web developer in Lausanne',
      pitch: ['', 'Fullstack', ' web developer in Lausanne. I build custom websites and applications, and I keep existing ones moving forward.'],
      cta: 'Get in touch',
      available: 'Available',
      place: 'Lausanne, Switzerland',
    },
    marquee: ['Custom websites', 'Web applications', 'Backend', 'Maintenance', 'SEO', 'Performance'],
    work: {
      title: 'Work',
      count: '05 · Selected',
      visit: 'Visit',
      items: [
        { ...projects.ecole42, context: 'Marvelous Digital', text: 'The three websites of the 42 coding school in Switzerland: 42 Lausanne, 42 Zurich and 42 Switzerland. The curriculum, applications, events and the offer for companies.', visitLabel: 'Visit the 42 Lausanne website' },
        { ...projects.lavey, context: 'Marvelous Digital', text: 'The website of Les Bains de Lavey, the hottest thermal water in Switzerland: the baths, the Grand Hôtel, the wellness area and the restaurants. In French, English and German.', visitLabel: 'Visit the Bains de Lavey website' },
        { ...projects.swisswine, context: 'Marvelous Digital', text: 'The showcase of Swiss wines: the six wine regions, the grape varieties, the winemakers, and interactive maps to explore the vineyards.', visitLabel: 'Visit the Swiss Wine website' },
        { ...projects.opera, context: 'Marvelous Digital', text: 'The website of the Opéra de Lausanne, a cultural institution in the city since 1871: the current season, online ticketing and cultural outreach.', visitLabel: 'Visit the Opéra de Lausanne website' },
        { ...projects.csem, context: 'Marvelous Digital', text: 'The website of CSEM, the Swiss technology innovation centre: its expertise, research programmes, news and job openings. In three languages.', visitLabel: 'Visit the CSEM website' },
      ] as Project[],
    },
    about: {
      title: 'About',
      place: 'Lausanne',
      statement: 'From the backend to the interface, I handle it all.',
      paragraphs: [
        'I am Nicolas Loison, a fullstack web developer based near Lausanne. I design and build websites and business applications, backend included, with the tools that fit each project.',
        'I also take over existing websites: maintenance, new features, performance and SEO. I work with companies and institutions across French-speaking Switzerland.',
      ],
      services: { title: 'What I do', items: ['Website builds', 'Custom applications', 'Maintenance and new features', 'SEO and performance'] },
    },
    contact: {
      title: 'Contact',
      lead: 'A website to build, an application to grow, a hand on a project? Drop me a line.',
      cta: 'Say hello',
      ctaLabel: 'Email me at',
      copy: 'Copy',
      copied: 'Copied ✓',
    },
    footer: { rights: '© 2026 Nicolas Loison', before: 'Landing zone ↓', after: 'Message received ✦', top: 'Back to top ↑', write: 'Write', browse: 'Browse', follow: 'Follow', newTab: '(new tab)' },
    legal: {
      path: '/en/legal/',
      title: 'Legal notice and privacy',
      description: 'Legal notice and privacy policy for the website of Nicolas Loison, web developer in Lausanne: publisher, hosting, personal data and cookies.',
      updated: 'Last updated: December 2026',
      back: 'Back to home',
      sections: [
        { title: 'Publisher', text: ['This website is published by Nicolas Loison, web developer, Lausanne, Switzerland.', 'Contact: contact@nicolasloison.ch'] },
        { title: 'Hosting', text: ['The website is hosted in Switzerland by Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (Geneva).'] },
        { title: 'Personal data', text: ['This website has no form, no user account and no newsletter. I do not collect any personal data without your knowledge.', 'If you email me, I use your address and your message only to reply to you. I do not share them with anyone.', 'Like any hosting provider, Infomaniak keeps technical logs (IP address, date, requested page) to keep the service secure and running.'] },
        { title: 'Cookies and statistics', text: ['This website sets no cookies and uses no advertising tracker.', 'To know how many people visit it, I use Matomo, an analytics tool installed on my own hosting in Switzerland. It works without cookies, IP addresses are anonymised and the statistics are not shared with anyone.','Fonts and scripts are served from this website: your browser does not contact any third-party service when you visit it.'] },
        { title: 'External links', text: ['Links to my clients’ websites, to GitHub and to LinkedIn lead to services that apply their own privacy policies.'] },
        { title: 'Intellectual property', text: ['The texts, design and code of this website belong to me. The names and websites of the projects shown belong to their respective owners.'] },
        { title: 'Your rights', text: ['Under the Swiss Federal Act on Data Protection (FADP), you can ask to access, correct or delete the data that concerns you by writing to contact@nicolasloison.ch.'] },
      ],
    },
    notFound: { title: 'Page not found', text: 'This page does not exist or has moved.', back: 'Back to home' },
    jobTitle: 'Fullstack web developer',
  },
} as const;
