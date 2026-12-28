# Sathi: multimodal voice assistant

## Setup (Node 20.12 or newer)
    npm install
    cp .env.example .env      # add your Anthropic API key
    npm run server            # terminal 1
    npm run dev               # terminal 2

Computer: https://localhost:5173. Phone on the same Wi-Fi: https://<computer-ip>:5173 (accept the certificate warning).

## Environment variables
- ANTHROPIC_API_KEY: required, server only
- CLAUDE_MODEL: default claude-sonnet-5-6
- PORT: default 8787 (if changed, update vite.config.ts)

## Install as an app
Needs a trusted certificate, so deploy: `npm run build`, then `npm start` behind an HTTPS host.
Android Chrome: menu > Install app. iPhone Safari: Share > Add to Home Screen.
Before sharing a public URL, add user login: the built-in rate limit alone will not protect your API bill.

## Folders
    server/index.js   API proxy
    public/           manifest, service worker, icons
    src/hooks/        microphone, speech output, camera
    src/services/     AI calls, image resizing, saved chat
    src/components/   camera view, chat timeline
    src/App.tsx       screen and conversation flow

## Phone limits
- Auto: replies match your language, but voice input listens in the phone's system language. Pick 한국어 or नेपाली to speak it.
- Nepali voice output depends on the phone; without one a Hindi voice is used if present.
- iPhone voice input can fail in the installed app; use Safari. Loop mode may need a tap on some phones.
- Offline, the app shell may load but answers need internet.
