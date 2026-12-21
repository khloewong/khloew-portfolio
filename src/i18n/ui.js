// Interface text in both languages. Edit the Chinese here if you want different wording.
export const UI = {
  en: {
    work: 'Work', about: 'About', portraitHint: 'Add your portrait: public/images/portrait.jpg', skip: 'Skip to content', switchTo: '中文',
    home: 'Home', allWork: 'All work', year: 'Year', role: 'My role', affiliation: 'Affiliation',
    theme: 'Themes', language: 'Language', format: 'Format', area: 'Area',
    openText: 'Read the published work', openVideo: 'Watch', openInteractive: 'Open the interactive', openOther: 'View the published work',
    otherLang: 'Read in the other language', archive: 'Archived copy', report: 'Read the report',
    impacts: 'Key impacts', credits: 'Credits and recognition', gallery: 'Gallery', video: 'Video',
    related: 'Related work', originalTitle: 'Original title', undated: 'Undated', other: 'Other',
    groupBy: 'Group by', byMedium: 'Medium', byFormat: 'Format', byYear: 'Year', byOutlet: 'Outlet',
    emptyArea: 'Projects will appear here soon.', notFound: 'Page not found',
    notFoundText: 'This address does not exist on the site.', backHome: 'Back to the home page',
    contact: 'Contact', email: 'Email', elsewhere: 'Elsewhere', projectsCount: (n) => (n === 1 ? '1 project' : `${n} projects`),
    mediumLabels: { Text: 'Written', Video: 'Video', Interactive: 'Interactive and data', Audio: 'Audio', Visual: 'Visual' },
    languages: { English: 'English', Chinese: 'Chinese', Malay: 'Malay' },
    themes: {},
  },
  zh: {
    work: '作品', about: '關於', portraitHint: '請加入肖像照：public/images/portrait.jpg', skip: '跳到主要內容', switchTo: 'EN',
    home: '首頁', allWork: '全部作品', year: '年份', role: '我的角色', affiliation: '單位',
    theme: '主題', language: '語言', format: '形式', area: '領域',
    openText: '閱讀已發表作品', openVideo: '觀看影片', openInteractive: '開啟互動專題', openOther: '查看已發表作品',
    otherLang: '閱讀另一語言版本', archive: '存檔版本', report: '閱讀報告',
    impacts: '主要影響', credits: '製作名單與獎項', gallery: '圖集', video: '影片',
    related: '相關作品', originalTitle: '原標題', undated: '年份不詳', other: '其他',
    groupBy: '分類方式', byMedium: '媒介', byFormat: '形式', byYear: '年份', byOutlet: '媒體',
    emptyArea: '作品即將上線。', notFound: '找不到頁面',
    notFoundText: '本站沒有這個網址。', backHome: '回到首頁',
    contact: '聯絡', email: '電郵', elsewhere: '其他連結', projectsCount: (n) => `${n} 項作品`,
    mediumLabels: { Text: '文字', Video: '影片', Interactive: '互動與數據', Audio: '聲音', Visual: '視覺' },
    languages: { English: '英文', Chinese: '中文', Malay: '馬來文' },
    themes: {
      'Gender & sexuality': '性別與性', Decolonisation: '去殖民', 'Technology & society': '科技與社會',
      'Environment & climate': '環境與氣候', Labour: '勞動', 'Cultural identity': '文化認同',
      Politics: '政治', 'Arts & culture': '藝術與文化',
    },
  },
};
export const MEDIUM_ORDER = ['Text', 'Video', 'Interactive', 'Audio', 'Visual'];
export const LANGS = ['en', 'zh'];
