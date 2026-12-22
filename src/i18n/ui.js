// Interface text in both languages. Edit the Chinese here if you want different wording.
export const UI = {
  en: {
    work: 'Work', about: 'About', portraitHint: 'Add your portrait: public/images/portrait.jpg', skip: 'Skip to content', switchTo: '中文',
    home: 'Home', year: 'Year', role: 'My role', affiliation: 'Affiliation',
    theme: 'Themes', openOther: 'View the published work', impacts: 'Key impacts', undated: 'Undated', other: 'Other',
    groupBy: 'Group by', byFormat: 'Format', byYear: 'Year', byOutlet: 'Outlet', byTheme: 'Theme', byLanguage: 'Language',
    emptyArea: 'Projects will appear here soon.', backHome: 'Back to the home page',
    prevArea: 'Previous', nextArea: 'Next', moreWork: 'More work', backToTop: 'Back to top', newTab: 'opens in a new tab', email: 'Email',
    languages: { English: 'English', Chinese: 'Chinese', Malay: 'Malay' },
    roles: {}, hello: 'Hello, I’m', selected: 'Selected work', allAreas: 'Browse more work', biography: 'About', contactTitle: 'Contact', contactText: 'Write to me about commissions, collaborations or speaking invitations.', readBio: 'Read my full bio',
    themes: {},
  },
  zh: {
    work: '作品', about: '關於', portraitHint: '請加入肖像照：public/images/portrait.jpg', skip: '跳到主要內容', switchTo: 'EN',
    home: '首頁', year: '年份', role: '我的角色', affiliation: '單位',
    theme: '主題', openOther: '查看已發表作品', impacts: '主要影響', undated: '年份不詳', other: '其他',
    groupBy: '分類方式', byFormat: '形式', byYear: '年份', byOutlet: '媒體', byTheme: '主題', byLanguage: '語言',
    emptyArea: '作品即將上線。', backHome: '回到首頁',
    prevArea: '上一頁', nextArea: '下一頁', moreWork: '更多作品', backToTop: '回到頁首', newTab: '在新分頁開啟', email: '電郵',
    languages: { English: '英文', Chinese: '中文', Malay: '馬來文' },
    roles: { "Journalist": "記者", "Journalist and translator (collective work)": "記者及譯者（團隊作品）", "Freelance journalist": "獨立記者", "Columnist": "專欄作者", "Producer": "製作人", "Producer & Interviewer": "製作人、採訪", "Producer, Director, Interviewer, Scriptwriter": "製作人、導演、採訪、編劇", "Producer, Director, Interviewer, Scriptwriter, Editor (rough cut)": "製作人、導演、採訪、編劇、粗剪", "Director & Editor": "導演、剪輯", "Researcher": "研究員", "Master‘s Dissertation": "碩士論文", "Guest Speaker": "客座講者", "Speaker": "講者", "Panelist": "與談人" },
    hello: '你好，我是', selected: '精選作品', allAreas: '瀏覽更多作品', biography: '關於我', contactTitle: '聯絡', contactText: '歡迎來信洽談邀稿、合作或演講邀約。', readBio: '閱讀完整簡介',
    themes: {
      'Gender & sexuality': '性/別', Policies: '政策', Media: '媒體', 'Culture & History': '文化與歷史', Decolonisation: '去殖民', 'Technology & society': '科技與社會',
      'Environment & climate': '環境與氣候', Labour: '勞動', 'Cultural identity': '文化認同',
      Politics: '政治', 'Arts & culture': '藝術與文化',
    },
  },
};

// The language code written into the page for browsers and screen readers.
export const langCode = (lang) => (lang === 'zh' ? 'zh-Hant' : 'en');
