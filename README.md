# 2027 life planner

A planner for 2027 in plain HTML, CSS and JavaScript. No build step, no framework, no packages.

## Run it on your computer
1. Unzip the folder.
2. Open `src/local.html` in Chrome, Edge, Safari or Firefox.

Or serve it: `python3 -m http.server 8000 --directory src`, then open http://localhost:8000/local.html

## Put it on GitHub Pages
1. Create a repository on GitHub.
2. Push the **contents** of this folder to the root of its `main` branch, including the hidden `.github` folder:

        git init -b main
        git add .
        git commit -m "2027 life planner"
        git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
        git push -u origin main

3. In the repository, open Settings, Pages, and set **Source** to **GitHub Actions**.
4. Open the Actions tab. If the first run failed because Pages was not switched on yet, run it again.

The site address is shown on the finished `deploy` job, usually `https://YOUR-NAME.github.io/YOUR-REPO/`.
Every push to `main` tests the planner and, if the test passes, publishes it again.

**Privacy:** the published site can be opened by anyone who has the address. The files start with placeholder
values only, and what you type stays in your own browser.

**Your entries:** the Pages copy works like the computer copy below. They stay in that one browser, and
vision board photos are not available. Download a backup from Settings regularly; Safari can clear stored data
for sites you have not opened for a while.

## Two ways to run

| | On claude.ai (`index.html`) | On your computer (`local.html`) |
|---|---|---|
| Where entries are saved | Your private area of the artifact's database | This browser only (localStorage) |
| Sync between devices | Yes | No |
| Photos on the vision board | Yes | No (needs the artifact's file storage) |
| PDF report, backup, CSV, calendar file | Yes | Yes |
| Photos on the travel map | Yes (this browser only) | Yes (this browser only) |

To move entries to the local copy: Settings, Download a backup (online), then Restore a backup (local).

Fonts load from Google Fonts. Offline, the browser's fallback fonts are used.

## Pages
Today (with Search), Calendar, Health, Goals, Focus, Finances, Content, Vision board, Year in balloons,
Career, Purchases, Travel map, Monthly review, Insights, Settings.

Career, Purchases, Travel map and Focus records are saved in the browser only, on both versions. They do not sync.

## First run
The name is `User`, habits are `example1` to `example5`, goals are `goal1` to `goal4`, Career has one example
application and one example document, and Purchases is empty. Change them in the app.

## Folder
    src/        the app
    docs/       data model, user guide, testing, screenshots
    tests/      browser smoke test
    .github/    workflow that publishes to GitHub Pages
    ARCHITECTURE.md   how it fits together
    CLAUDE.md         rules for Claude when editing the code
    PROMPT.md         a prompt that rebuilds this planner
    CHANGELOG.md      what changed in each version

## Before you share a backup
This folder holds no saved entries or photos. A backup file you download from Settings does, so keep it private.
