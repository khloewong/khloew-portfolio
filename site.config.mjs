// ============================================================
//  SITE SETTINGS: the main file you edit for set-up.
//  Lines starting with // are notes for you and are ignored.
// ============================================================
export default {
  // Your GitHub username and the repository (project folder) name on GitHub.
  githubUser: 'khloewong',
  repoName: 'khloew-portfolio',

  // Keep false while testing on the free github.io address.
  // Change to true on the day you point khloew.com at GitHub.
  customDomainLive: false,
  customDomain: 'https://www.khloew.com',

  // Draft rows are shown while this is true. Set to false before launch.
  includeDrafts: true,

  // Show a subcategory heading even when it has no projects yet.
  showEmptySections: false,

  siteTitle: { en: 'Wong Kai Hui (Khloe)', zh: '黃凱薈' },
  // The big title on the home page.
  headline: { en: 'Journalist / Researcher', zh: '記者／研究者' },
  tagline: {
    en: 'Journalist, editor, producer and researcher',
    zh: '記者、編輯、製作人及研究者',
  },
  email: 'kaihui1015@gmail.com',
  linkedin: 'https://www.linkedin.com/in/wongkaihui/',
  instagram: 'https://www.instagram.com/kaihui.wong/',

  // Portrait on the home page. Put the file in public/images and type its name here.
  // Leave the file out and a grey placeholder shows instead.
  portrait: 'wkh_round_portrait.png',
  portraitAlt: { en: 'Portrait of Wong Kai Hui', zh: '黃凱薈的肖像照' },

  // The four areas and their subcategories now live in src/data/categories.csv
  // (rename them there, in English and Chinese).
};
