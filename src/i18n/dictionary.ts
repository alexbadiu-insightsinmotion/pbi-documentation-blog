export type Lang = 'en' | 'fr';

export const dictionary = {
  en: {
    nav: {
      home: 'Home',
      fabricApps: 'Fabric Apps',
      deneb: 'Deneb',
      tmdl: 'TMDL',
      themes: 'Themes',
      search: 'Search',
      contact: 'Contact',
    },
    langSwitch: 'FR',
    hero: {
      eyebrow: 'A blog on documenting Power BI, properly',
    },
    // Chrome strings only. The gallery's prose lives in src/i18n/deneb.ts.
    deneb: {
      navLabel: 'Templates',
      viewTemplate: 'View template',
      templateJson: 'Template JSON',
      // Prefix for a heading's '#' permalink, e.g. 'Link to 04 — Ring chart'.
      anchorLabel: 'Link to',
      // Alt text for the 7 PNG thumbnails, built from the template's own label so
      // it stays translated and cannot drift from the caption beside it.
      thumbAlt: (label: string) => 'Deneb template: ' + label,
    },
    // Rendered on FR pages only. The page copy is translated; the GitHub
    // documents it links out to are not, which is what this says.
    linkedDocsNote: 'The linked documents are in English.',
    subscribeBlock: {
      heading: 'Get new posts by email',
      lede: "One click, through GitHub's own notifications. No newsletter and no signup form.",
      cta: 'Watch this repo',
      hint: 'On the page that opens, pick <strong>All Activity</strong> (or Custom &rarr; Discussions).',
      how: 'How does this work?',
    },
    footer: {
      contact: 'Contact',
      site: 'Site',
      subscribe: 'Subscribe',
    },
    readMore: 'Read more',
    fabricApps: {
      title: 'Fabric Apps',
      eyebrow: 'Fabric Apps',
      headline: 'Apps on your own data, <span class="accent">with agents inside</span>.',
      lede: 'Microsoft Fabric Apps keep your data, store what you write and run AI agents next to the charts. These posts follow apps I build with them, from the data engineering to the agents.',
      metaDescription: 'Posts on apps built with Microsoft Fabric Apps: data engineering, semantic models and AI agents in one app.',
      empty: 'No posts yet.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      fabricApps: 'Fabric Apps',
      deneb: 'Deneb',
      tmdl: 'TMDL',
      themes: 'Thèmes',
      search: 'Recherche',
      contact: 'Contact',
    },
    langSwitch: 'EN',
    hero: {
      eyebrow: 'Un blog sur la documentation Power BI, sérieusement',
    },
    deneb: {
      navLabel: 'Templates',
      viewTemplate: 'Voir le template',
      templateJson: 'JSON du template',
      anchorLabel: 'Lien vers',
      thumbAlt: (label: string) => 'Template Deneb : ' + label,
    },
    linkedDocsNote: 'Les documents liés sont en anglais.',
    subscribeBlock: {
      heading: 'Recevoir les nouveaux articles par e-mail',
      lede: 'Un clic, via les notifications GitHub. Pas de newsletter, pas de formulaire.',
      cta: 'Suivre ce dépôt',
      hint: 'Sur la page qui s’ouvre, choisissez <strong>All Activity</strong> (ou Custom &rarr; Discussions).',
      how: 'Comment cela fonctionne&nbsp;?',
    },
    footer: {
      contact: 'Contact',
      site: 'Site',
      subscribe: "S'abonner",
    },
    readMore: 'Lire la suite',
    fabricApps: {
      title: 'Fabric Apps',
      eyebrow: 'Fabric Apps',
      headline: 'Des apps sur vos propres données, <span class="accent">avec des agents dedans</span>.',
      lede: 'Les Fabric Apps de Microsoft gardent vos données, enregistrent ce que vous écrivez et font tourner des agents IA à côté des graphiques. Ces articles suivent les apps que je construis avec elles, de l’ingénierie des données jusqu’aux agents.',
      metaDescription: 'Articles sur des apps construites avec Microsoft Fabric Apps : ingénierie des données, modèles sémantiques et agents IA dans une seule app.',
      empty: 'Pas encore d’article.',
    },
  },
} as const;

export function t(lang: Lang) {
  return dictionary[lang];
}
