# QA Interview Prep PWA

A small Progressive Web App for iPhone interview practice.

## What is included

- 72 QA interview questions and answers
- EN / RU language switcher
- Search across English and Russian text
- Categories: Basics, Testing Types, Agile/Jira, API, SQL/Database, Automation, Mobile, Behavioral
- Favorites
- Training mode with cards
- Buttons: Show Answer, I know this, Need practice, Next
- Voice answer practice with microphone transcript when the browser supports SpeechRecognition
- Manual typed answer box as a fallback
- Saved progress in localStorage
- Offline support with a service worker

## How to use on iPhone

1. Upload the folder to GitHub Pages, Netlify, Vercel, or another static hosting service.
2. Open the link in Safari on your iPhone.
3. Tap Share.
4. Tap Add to Home Screen.
5. Open it like a normal app.

## How to update an existing hosted version

Replace the old files with the new files from this folder:

- index.html
- styles.css
- app.js
- manifest.webmanifest
- sw.js
- icons folder

The service worker cache version was updated to `qa-prep-pwa-v5`, so the new files should refresh after the browser updates the cache.
