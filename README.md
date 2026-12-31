# 2027 life planner

A planner for 2027 in plain HTML, CSS and JavaScript. No build step, no framework, no packages.

## Run it on your computer
1. Unzip the folder.
2. Open `src/local.html` in Chrome, Edge, Safari or Firefox.

Or serve it: `python3 -m http.server 8000 --directory src`, then open http://localhost:8000/local.html

## Two ways to run

| | On claude.ai (`index.html`) | On your computer (`local.html`) |
|---|---|---|
| Where entries are saved | Your private area of the artifact's database | This browser only (localStorage) |
| Sync between devices | Yes | No |
| Photos on the vision board | Yes | No (needs the artifact's file storage) |
| PDF report, backup, CSV, calendar file | Yes | Yes |

To move entries to the local copy: Settings, Download a backup (online), then Restore a backup (local).

Fonts load from Google Fonts. Offline, the browser's fallback fonts are used.

## Pages
Today, Calendar, Health, Goals, Finances, Content, Vision board, Year in balloons, Monthly review, Settings.

## Folder
    src/        the app
    docs/       data model, user guide, testing, screenshots
    tests/      browser smoke test
    ARCHITECTURE.md   how it fits together
    CLAUDE.md         rules for Claude when editing the code
    PROMPT.md         a prompt that rebuilds this planner
    CHANGELOG.md      what changed in each version

## Before you share this folder
The starting name, word, goals and habits in `src/store.js` (`DEF`) are your own answers.
Edit them first if you don't want others to see them. No saved entries or photos are in this zip.
