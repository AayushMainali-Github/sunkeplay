# SunKePlay

A browser-first, voice-led YouTube player for jumping to lyrics, dialogue, and lecture moments.

## Run locally

Serve this directory over HTTPS or on `localhost`, then open it in a browser with Web Speech Recognition support. Allow microphone access and choose Hindi + Hinglish, English (India), Marathi, or Bengali.

## Run with Docker

Run `docker compose up --build`, then open `http://localhost:3000`. The container serves the static app through Nginx. SunKePlay needs no `.env` file, secrets, or API keys to start.

## Transcript indexes

The three demo buttons include small example indexes for trying the voice flow. For another YouTube video, load its URL and add a timestamped `.vtt` or `.srt` caption file from the transcript drawer. The YouTube IFrame Player API embeds the video; it does not expose arbitrary video captions to a static page.

The search normalizes Devanagari and Latin-script Hindi, applies phonetic matching, and understands spoken timestamp forms such as `barah minute chalees second`, `sawa do minute`, and `15 seconds peeche`.
