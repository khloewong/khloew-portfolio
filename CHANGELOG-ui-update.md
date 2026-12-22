# Site update 15, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 14 (listed below). Where they differ, this update wins.

## Titles (src/styles/theme.css)
- Full stop removed from every large title: the five project areas, work, browse more work, about and contact.

---

# Site update 14, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 13 (listed below). Where they differ, this update wins.

## Colours (src/styles/theme.css)
- Every page now has the same near-white background, FFFEFB. Change --bg for a different one, such as #fff for pure white.
- Each area page is told apart by the colour of its main title only. Edit these under TITLE COLOURS.
- Group by buttons and the Previous and Next blocks are outlined instead of filled.
- Text cards on the home page have a light tint of their area colour again.

---

# Site update 13, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 12 (listed below). Where they differ, this update wins.

## New look (src/styles/theme.css, a new file)
- Warm yellow home page with navy text. Each area page uses a light tint of its own area colour.
- Titles use Poppins (free, SIL Open Font License, files in src/fonts). Body text stays Bespoke Sans.
- Colours are at the top of theme.css under PAGE COLOURS.

## Home page
- Title: "Journalist / Researcher" (記者／研究者). Edit it under headline in site.config.mjs.
- Portrait: uneven shape with doodle lines, drawn in src/components/Portrait.astro. The photo file is unchanged.
- One button, "Read my full bio", opens the About page.
- "Selected work" is now "work." and "Browse all work" is now "browse more work."
- Biography removed from the home page. The nine selected projects and the category list are unchanged.

## About page
- /about/ and /zh/about/ are now real pages with your full biography and contact details. Linked from the button and the footer.
- Five short headings added to the biography. The paragraphs are unchanged. Edit in src/content/about.en.md and about.zh.md.
- New sentence in the contact section. Edit contactText in src/i18n/ui.js.

## Project area pages
- Large coloured title, dotted headings, and a clearer Group by control.
- Articles, Research and Public Sharing: the heading sits beside its list and stays visible as you scroll.
- Video and Visual Storytelling: two staggered columns.
- Previous and Next are blocks in the colour of the area they open.

---

# Site update 12, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 11 (listed below). Where they differ, this update wins.

## Best work (projects.csv, Best work column)
- Row 1, large: 006 = 1, 039 = 2, 022 = 3
- Row 2, smaller with picture: 033 = 4, 046 = 5, 023 = 6
- Row 3, text cards: 058 = 7, 050 = 8, 057 = 9
- Cleared: 045 The Quiet Resonance. It stays on the Video Production page.

## Home page
- The row of smaller projects with pictures now comes before the row of text cards.

---

# Site update 11, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 10 (listed below). Where they differ, this update wins.

## Best work (projects.csv, Best work column)
- Row 1, large: 006 = 1, 039 = 2, 022 = 3
- Row 2, text only: 058 = 4, 050 = 5, 057 = 6 (057 is new)
- Row 3, small with picture: 045 = 7, 033 = 8, 046 = 9, 023 = 10

## Home page
- Picks without a thumbnail are now grouped in their own row, under the three large ones. The site does this by itself: from number 4 onwards, projects with no picture go to row 2 and the rest go to row 3.

---

# Site update 10, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 9 (listed below). Where they differ, this update wins.

## Best work (projects.csv, Best work column)
- Large: 006 = 1, 039 = 2, 022 = 3
- Small: 045 = 4, 058 = 5, 033 = 6, 050 = 7, 046 = 8, 023 = 9

## Home page
- Selected work is now 3 large projects plus 6 smaller ones, in two rows of three. The smaller ones show the picture beside the text.

---

# Site update 9, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 8 (listed below). Where they differ, this update wins.

## Area labels (home page)
- Labels are now rounded, button-like rectangles with dark text. They replace the thin bars.
- New light Morandi colours: Articles & Features E6CDC9 dusty rose, Video Production C8D5DF haze blue, Visual Storytelling CDD8C5 sage, Research & Analytics D8CFE0 muted lilac, Public Sharing E9DCC0 oat.
- Labels darken slightly on hover.
- Text cards without a picture have rounded corners and a soft tint of their area colour.

---

# Site update 8, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 7 (listed below). Where they differ, this update wins.

## Area labels (home page)
- Back to the thin coloured bar with coloured text. The solid blocks from update 7 are removed.
- The five area colours from update 7 stay the same.

---

# Site update 7, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 6 (listed below). Where they differ, this update wins.

## Area colours (src/styles/global.css, AREA COLOURS)
- Articles & Features: 8A5660 Smoky Rose
- Video Production: 212D40 Deep Space Blue
- Visual Storytelling: 421810 Rich Mahogany
- Research & Analytics: 364156 Charcoal Blue
- Public Sharing: 11151C Ink Black

## Area labels (home page)
- Labels are now solid blocks of colour with white text, instead of a thin bar. To undo, delete the SOLID AREA LABELS block at the end of global.css.

---

# Site update 6, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 5 (listed below). Where they differ, this update wins.

## Your best work (projects.csv, Best work column)
- 006 = 1, 033 = 2, 039 = 3 (large)
- 022 = 4, 045 = 5, 046 = 6, 023 = 7, 050 = 8 (small)
- Cleared: 027, 044, 049, 002, 058

## Home page
- Each selected project now shows its format (Op-ed, Documentary, Thesis...) under the area name, in English and Chinese.

---

# Site update 5, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 4 (listed below). Where they differ, this update wins.

## Home page: 3 key projects plus 5 smaller ones
- Best work 1 to 3 appear large. 4 onwards appear small, five per row on computers. Awards show on the three key projects only.
- Added to Best work in projects.csv: 002 = 6, 058 = 7, 006 = 8. Numbers 1 to 5 are unchanged.
- Thumbnails are now 16:9, so text on them is not cut off.

## Project areas stand out more
- Area name sits above the thumbnail, in bold, with a coloured bar. Each area has its own colour.
- The same colours mark the five areas under Browse all work, now in one row on computers.
- Projects without a picture get a light tint of their area colour.
- To change a colour, edit AREA COLOURS in src/styles/global.css.

---

# Site update 4, 22 December 2026
Based on your 15:24 commit. Includes updates 1 to 3 (listed below). Where they differ, this update wins.

## Best work column (src/data/projects.csv)
- New column "Best work", next to Project name. It replaces the old "Featured" column.
- Type 1, 2, 3 and so on to put a project on the home page in that order. Number 1 gets the large slot.
- Type Yes to include a project after the numbered ones. Leave blank to keep it off the home page.
- Currently: 022 = 1, 027 = 2, 044 = 3, 049 = 4, 046 = 5.

## Articles & Features
- Blog-style list with small thumbnails, title, role, outlet and year. Brief Description shows under the title when filled in (computer screens only). On Chinese pages it uses Description in other language.
- New "Theme" option under Group by, with Chinese names. A project with several themes appears under each.
- Themes can now be separated by commas or semicolons.
- categories.csv: Page layout for this area is now "Article list".

## Video Production and Visual Storytelling
- Thumbnails are two per row on computers, in 16:9, so text on them is no longer cut off.

## Research & Analytics
- No thumbnails. Title on the left, details on the right. The two images from update 3 are no longer used, and Thumbnail file is blank for 049 and 050.
- On the home page, a project without a picture appears as a text card.

---

# Site update 3, 22 December 2026
Based on your 15:24 commit. Includes updates 1 and 2 (listed below).

## Home page
- New order: two-sentence introduction, Selected work, Browse all work, Biography.
- Edit the introduction in src/content/intro.en.md and src/content/intro.zh.md.
- Selected work comes from the Featured column in projects.csv. Type 1, 2, 3 and so on to choose projects and set their order. Clear the cell to remove one.
- Now featured: 022 (1), 027 (2), 044 (3), 049 (4), 046 (5).
- Awards show under a selected project when Credits and recognition is filled in.
- The name in the opening "Hi, I am..." line is gone. /about/ now opens the Biography section.

## Biography (src/content/about.en.md, about.zh.md)
- English: opening paragraph and current job moved to the introduction. Repeated Kontinentalist sentence merged into "At Kontinentalist, I combine in-depth stories with memorable information design."
- English: missing full stop after "Malaysia", "has received" to "have received", "Beyond institutional newsroom" to "newsrooms", "grassroot" to "grassroots", "Inter-Asian" to "Inter-Asia Cultural Studies", plus smaller grammar and spacing fixes.
- Chinese: 散見為 to 散見於, 短片紀錄片 to 紀錄短片, a missing 、 and spacing.

## Roles
- Role now shows on every thumbnail card and Public Sharing entry. Chinese translations are in src/i18n/ui.js, under roles.
- projects.csv: "Guest Speaker, " removed from the Affiliation of 053 and 054, because the role now shows separately.
- projects.csv: "(per LinkedIn post)" removed from Credits and recognition of 017, 022 and 024.

## Research images (two new files for public/images/thumbnails)
- 049: pro-russia-propaganda-narratives-chart.png, redrawn from the table on page 7 of the report.
- 050: whip-wielding-state-thesis-title.png, a designed title card.

---

# Site update 2, 22 December 2026
Includes everything from update 1 (listed below).

## Lead with the strongest work
- src/data/categories.csv: Articles & Features now runs Investigative Report, Features, Explainer, Policy Analysis, Op-ed, Daily News. The home page list follows the same order.
- The page introduction now matches that order and mentions opinion pieces (English and Chinese).

## Public Sharing
- src/data/categories.csv: three new subcategories: Talks & Lectures (演講與客座分享), Workshops (工作坊), Panels & Interviews (論壇與訪談).
- src/data/projects.csv, Format column: Talk = 0, 054, 056, 058. Workshop = 053, 059. Panel or interview = 055, 057.
- src/data/projects.csv, Link URL column:
  - 055: https://klscah.org.my/2022/09/28764.html
  - 057: https://podcasts.apple.com/us/podcast/id1642118234?i=1000627365918
- The page introduction no longer mentions columns, which now sit in Articles & Features.

## Text alignment
- src/styles/global.css: justified text and automatic hyphenation removed. All text is left-aligned.

## Repetition
- site.config.mjs: tagline is now "Journalist, editor, producer and researcher" (記者、編輯、製作人及研究者).
- src/layouts/Base.astro: your name still appears in the description search engines read.

---

# UI update, 22 December 2026
Based on the commit "Resolve thumbnail filenames in thumbnails directory".

## 1. Hover, focus and press effects
- src/styles/global.css: new INTERACTION section at the end of the file. Delete it to undo the visual changes.
- Text links: underline draws in from the left. Links inside the biography: underline thickens.
- Thumbnails: slow zoom. On Research & Analytics, hovering the picture, title or link now highlights the whole block.
- Home page subcategories: bullet grows into a dash and the text shifts slightly.
- Phones: pressed items dim. Keyboard focus on a linked thumbnail gives the same zoom.
- Card, GalleryGroups, RowGroups, FeatureGroups: a small arrow marks work that opens in a new tab. Screen readers hear "opens in a new tab".

## 2. Connections between pages
- src/layouts/Base.astro: "Home" added to the menu. The menu stays visible while scrolling. On phones it is one swipeable line.
- src/components/AreaPage.astro: "Home" is now "← Back to the home page". Each area page ends with Previous / Next area, a home link and "Back to top".
- src/i18n/ui.js: English and Chinese wording for the above.

## 3. Bug fix
- src/pages/writings, blog, videos, interactive-projects: these old addresses redirected to a deleted page (404). They now lead to the matching area page.

No text, project data or images were changed.
