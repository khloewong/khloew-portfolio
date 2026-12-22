# Your portfolio site: step-by-step guide

Work through the parts in order. Each step says exactly what to click or type. Do not skip Part A: everything else depends on it.

**What you are building, in plain words**
- A folder of files (this starter) turns your spreadsheet into a website.
- Your spreadsheet is the "database". When you add a row and republish, the site updates itself.
- GitHub stores the folder and hosts the website for free.
- Nothing here costs money. Your domain (khloew.com) is only connected at the very end, in Part H.

**Words you will see**
- *Terminal*: a window where you type commands. You only need five commands, and each is given in full.
- *Repository (repo)*: a project folder stored on GitHub.
- *Commit and push*: save a snapshot of your changes, then send it to GitHub.

---

## Part A: Install four free tools (once only, about 20 minutes)

1. **Node.js.** Go to nodejs.org and download the "LTS" version. Open the file and click Next until it finishes. It must be version 22.23 or newer.
2. **Visual Studio Code** (a text editor). Download it from code.visualstudio.com and install it.
3. **GitHub Desktop** (a point-and-click way to send files to GitHub). Download it from desktop.github.com and install it.
4. **A GitHub account.** Sign up free at github.com. Choose your username carefully: it appears in your preview address. Then open GitHub Desktop and sign in (File > Options on Windows, GitHub Desktop > Settings on Mac > Accounts).

## Part B: Open the starter on your computer

1. Unzip `khloew-portfolio.zip`. Move the unzipped folder `khloew-portfolio` somewhere easy, such as Documents.
2. Open Visual Studio Code. Choose **File > Open Folder** and pick `khloew-portfolio`.
3. Open the terminal inside it: **Terminal > New Terminal**. A panel opens at the bottom.
4. Type this and press Enter. It downloads the pieces the site needs (1 to 2 minutes, lots of text will scroll):
   ```
   npm install
   ```
5. Start the site on your computer:
   ```
   npm run dev
   ```
6. In the terminal you will see `http://localhost:4321/`. Hold Ctrl (Windows) or Cmd (Mac) and click it. Your site opens in the browser. It currently shows your 46 migrated projects.
7. To stop it, click in the terminal and press Ctrl+C. To start it again later, type `npm run dev`.

While `npm run dev` is running, every change you save in Visual Studio Code shows up in the browser within a second or two.

## Part C: Put your own details in

Open `site.config.mjs` in Visual Studio Code. Change these lines, then save (Ctrl+S or Cmd+S):

- `githubUser`: your GitHub username, inside the quote marks.
- `repoName`: leave as `khloew-portfolio` unless you want a different name. Use the same name in Part F.
- `siteTitle` and `tagline`: each has an `en` (English) and a `zh` (Chinese) line. Check the Chinese name `黃凱薈（Khloe）`: it is my guess at the traditional form, so correct it if needed.
- `portrait` and `portraitAlt`: the photo on the home page. Copy your photo into `public/images`, name it `portrait.jpg` (or change the name here). A vertical photo about 1200 pixels wide works best. Until then a grey placeholder shows.
- The four areas and their subcategories are **not** in this file any more: see Part D4.

Leave `customDomainLive` as `false` and `includeDrafts` as `true` for now.

**Biography (both languages).** Your biography is now the home page. Its text lives in two plain files: `src/content/about.en.md` (English) and `src/content/about.zh.md` (Chinese). I wrote the Chinese version as a translation of your English text: please read it and fix anything that does not sound like you. A link is written `[words you see](https://address)`.

**Interface words in Chinese** (menu labels, button names, theme names) are in `src/i18n/ui.js`. Edit the Chinese there if you prefer other wording.

## Part D: Load your spreadsheet

1. Use `portfolio_inventory_khloew_v3.xlsx`. Set **Status** to `Published` for every row you want live.
2. In Excel, click the **Projects** tab. Choose **File > Save As**, then pick **CSV UTF-8 (Comma delimited)**. Name it `projects.csv`. Excel only saves the tab you are on, which is what we want.
3. In Visual Studio Code, replace `src/data/projects.csv` with your new file.
4. Check the browser. If Chinese characters look garbled, save again as **CSV UTF-8**.

How each column is used:
- **Project area** and **Format** decide where a project appears. A blank Format places it under "Other" in its area.
- **Medium** (Text, Video, Interactive, Audio, Visual) groups the Journalism page by default.
- Journalism and Opinion pages have a "Group by" bar. Opinion groups by Format (default), Year or Outlet. Outlet uses the **Affiliation** column, so spell each outlet the same way every time.
- **Year** and **Affiliation** show on cards. **Role** and **Key impacts** also show on Research & Analytics blocks.
- **Title in other language** and **Description in other language**: fill only where you have a translation. If the original title is Chinese, type the English title here, and the reverse. Visitors reading in the other language see the translation. Otherwise they see the original title.
- A row appears if Status is `Published`. `Draft` rows show only while `includeDrafts` is `true`.
- Slug must be unique, lowercase, with hyphens. It identifies the row internally; project-detail pages are not generated.
- Cards link directly to published work and open it in a new tab. English uses Link URL, then Report or PDF, Video, and Archive URL. Chinese uses Link URL (other language), then Link URL, Report or PDF, Video, and Archive URL. If all are blank, the card is not clickable.
- Anything left blank is simply not shown.

## Part D2: Add images, video and reports

1. **Thumbnails and photographs:** copy image files into the `public/images` folder. Use JPG, about 1600 pixels wide, under 500 KB each. In the spreadsheet, type only the file name in **Thumbnail file** (for example `001-cover.jpg`).
2. **Video:** paste a YouTube or Vimeo address in **Video embed URL**. It is used as a card destination when higher-priority links are blank.
3. **Reports:** copy the PDF into `public/files`, then type its file name in **Report or PDF**. A web address also works and is used after Link URL.
4. If a thumbnail name is wrong or the file is missing, the site shows a grey placeholder instead of breaking.

## Part D4: Rename areas and subcategories

Everything about the four areas and their subcategories is in one table: the **Categories** tab of the spreadsheet (also saved as `src/data/categories.csv`).

| Column | What it does |
|---|---|
| Level | `Area` (the four header links) or `Format` (a subcategory) |
| Belongs to area | For a subcategory: which area it sits under |
| Value | The name stored in the Projects tab. Change it only if you also change the same text in Projects |
| URL slug | The word in the web address. Lowercase, hyphens, no spaces |
| English label and Chinese label | **The names visitors see.** Change these freely |
| English description and Chinese description | The short line under an area title (areas only) |
| Page layout | How an area page looks: Grouped thumbnails, Large feature blocks, List with thumbnails or Image gallery |

To rename something visitors see:
1. In the Categories tab, edit its English label and Chinese label.
2. Save the tab as CSV UTF-8 named `categories.csv` (File > Save As, with the Categories tab open).
3. Replace `src/data/categories.csv` in the site folder. Check the browser, then commit and push (Part G).

To add a subcategory, fill a spare row from row 10 down: Level `Format`, the area it belongs to, a Value, a slug and both labels. Then add the same Value to your Projects rows. To add or remove an area, use rows 2 to 9 in the same way. Menu labels, theme names and medium names are in `src/i18n/ui.js`.

## Part D5: The font

The site uses **Bespoke Sans** (Indian Type Foundry, via Fontshare). The files are in `src/fonts` and are used exactly as supplied. Bespoke Sans has no Chinese characters, so Chinese text appears in your visitor's own system font (PingFang on Apple devices, Microsoft JhengHei on Windows).

To change the font later, edit the `@font-face` blocks and the `--font` line in `src/styles/theme.css`. Text size and colours are in the same file.

Licence notes (read `src/fonts/BespokeSans-LICENSE-FFL.txt` for the full text): you may use the font on your own website, including self-hosting, for free. You may not edit or re-subset the font files, or hand them to other people. Your GitHub repository must be public for free hosting, so keep only the two `.woff2` files in the repository (as in this starter) and keep the original zip, with the TTF and OTF files, on your own computer.

## Part D3: The English and Chinese switch

- The switch is the "中文" / "EN" link at the top right of every page.
- It translates the menu, area and subcategory names, labels and your biography. It does not claim that every article has a translation: work titles stay in their original language unless you fill in **Title in other language**.
- Chinese pages live under `/zh/`, for example `khloew.com/zh/`.

## Part E: Add the full text of your Wix-hosted articles

About 20 projects link to copies of articles stored on your Wix site. Once Wix is switched off, those links break, so move the text into this site.

1. In Visual Studio Code, open the folder `src/articles`.
2. Make a new file named exactly like the row's Slug, plus `.md`. Example: `som-forest-home-to-tapirs-and-elephants-or-mining-site-for-pahang-royals.md`.
3. Paste the article text into the file. Put `## ` before a subheading and `> ` before a quote. Save.
4. The text now shows on that project's page. Then change the row's **Link URL** in the spreadsheet to the original Malaysiakini address if you have it, or leave it blank.

Check each outlet's contract before republishing full text.

## Part F: Put the site on GitHub

1. In GitHub Desktop, choose **File > Add local repository** and pick the `khloew-portfolio` folder. If it says "this directory does not appear to be a Git repository", click **create a repository** in that message, keep the name, and click Create.
2. Make sure the branch name shown at the top is `main`.
3. In the left panel, type a short summary such as `First version` and click **Commit to main**.
4. Click **Publish repository**. Untick "Keep this code private" (free GitHub hosting needs it public) and click Publish.
5. Open github.com in your browser and go to your new repository. Click **Settings > Pages**. Under "Build and deployment", set **Source** to **GitHub Actions**.
6. Click the **Actions** tab. A job called "Deploy site to GitHub Pages" runs for about a minute. A green tick means it worked.
7. Your site is live at `https://YOUR-USERNAME.github.io/khloew-portfolio/`.

If the tick is red, click the failed job, copy the error text and send it to me.

## Part G: Updating the site later

1. Edit files or replace `projects.csv`.
2. Open GitHub Desktop. It lists your changes.
3. Type a summary, click **Commit to main**, then **Push origin**.
4. Wait about a minute. The site updates itself.

Before launch, set `includeDrafts` to `false` in `site.config.mjs`, so unfinished rows stay hidden.

## Part H: Connect khloew.com (do this last)

Do not start this until you are happy with the preview. Tell me when you reach this step, and I will walk through it with you. In outline:

1. In `site.config.mjs`, set `customDomainLive` to `true`.
2. Create a file called `CNAME` (no extension) inside the `public` folder, containing one line: `www.khloew.com`.
3. Commit and push.
4. In GitHub, **Settings > Pages**, enter `www.khloew.com` under Custom domain.
5. Where your domain is registered, add the DNS records GitHub lists in its Pages documentation, then tick **Enforce HTTPS** once it becomes available.
6. Keep your Wix plan until the new site loads correctly at khloew.com.

Old Wix addresses (`/videos`, `/writings`, `/blog`, `/interactive-projects` and `/post/...`) already forward to the matching new pages.

In step 2 of Part H, the `CNAME` file goes in the `public` folder as before.

---

## If something goes wrong

| Problem | Try |
|---|---|
| `npm` is not recognised | Close and reopen Visual Studio Code after installing Node.js |
| Site is empty | Check Status is `Published` (or `includeDrafts` is `true`), and that Project area matches a name in `site.config.mjs` |
| Chinese text is garbled | Save the spreadsheet as **CSV UTF-8** |
| A row is missing | Check Slug and Project name are filled in |
| The live site has no styling | Confirm `repoName` in `site.config.mjs` matches your GitHub repository name exactly |
| Red cross in the Actions tab | Copy the error text and send it to me |

## What is in the folder

- `site.config.mjs`: your settings (titles, portrait, contact links)
- `src/data/categories.csv`: area and subcategory names, in English and Chinese
- `src/content/`: your biography in English and Chinese
- `src/i18n/ui.js`: interface words in both languages
- `public/images` and `public/files`: pictures and PDFs
- `src/fonts`: the Bespoke Sans web font files and licence
- `src/data/projects.csv`: the database
- `src/articles/`: full-text copies of articles
- `src/pages/`: other pages
- `src/styles/theme.css`: fonts, text size and colours
- `src/components/` and `src/styles/global.css`: the building blocks of each page and their layout
- `.github/workflows/deploy.yml`: the instruction that publishes the site (leave as is)
