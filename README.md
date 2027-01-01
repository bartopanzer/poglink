# PogLink

Userscript for **Twitch** and **Kick** (Tampermonkey / Violentmonkey, Chrome and Firefox). Version **0.0.1 (beta)**.

> Runs **locally** in your browser. Your data, favorites and tokens stay on your device and are sent only to Twitch or Kick. Keeping them safe is your responsibility.

Presentation page: https://bartopanzer.github.io/poglink/

## Install

1. Install Tampermonkey or Violentmonkey.
2. Open the raw script and confirm the install: https://raw.githubusercontent.com/bartopanzer/poglink/main/poglink.user.js
3. Open a Twitch or Kick channel and click the PogLink icon (next to Drops on Twitch, next to the Kicks counter on Kick).

Private/incognito windows: allow your userscript manager there in the browser's extension settings. Data saved in a private window is separate and you must log in again.

## Features

- **Stream link**: copy the video's web address (technical name: HLS) for VLC or other players.
- **Watch or record**: open a live in a new tab, or record it in a background tab that keeps recording when muted and saves automatically when the stream ends.
- **VODs**: download the whole VOD or a range, choose the quality, or add it to an automatic download queue.
- **Favorites** for Twitch and Kick at the same time, with optional auto-download of new VODs and auto-record when a streamer goes live (a page of that platform must be open).
- **Chat logs** (txt, json, csv): Twitch only, experimental.
- **Settings as a tree**: shared settings, plus separate settings per platform if you enable them. Theme preview, pinnable and resizable panel, download folder (Chrome/Edge), backup and restore.
- **Login**: use your own session, a custom token or no login, chosen from menus.
- **Languages**: English, Italiano, Russian, Deutsch, Francais, Korean, Espanol, Portugues, Japanese, Chinese (long texts may stay in English).

## Limits and honesty

- Beta: not tested in every browser. Kick works through the site's internal data, which can change.
- PogLink does not remove ads and does not unlock subscriber-only or restricted content. With your own login, content opens only if your account already has access.
- Recording with a manually chosen file can leave an incomplete or unreadable file if the tab or browser closes early.
- Automatic downloads and recordings can fail and fill memory and disk.
- Not affiliated with Twitch or Kick.

## Italiano

Userscript per **Twitch** e **Kick** (Tampermonkey / Violentmonkey). Funziona in locale nel browser: dati e token restano sul tuo dispositivo e vanno solo a Twitch o Kick; la loro custodia e responsabilita di chi lo usa.

- Installa Tampermonkey o Violentmonkey, poi apri il file grezzo `poglink.user.js` e conferma.
- Link del flusso, guarda in una nuova tab o registra in una tab in background, download dei VOD (interi o parti) con coda automatica.
- Preferiti di Twitch e Kick insieme, download automatico dei nuovi VOD e registrazione automatica quando vanno in live.
- Impostazioni ad albero, impostazioni separate per piattaforma, anteprima dei temi, backup e ripristino.
- Non rimuove pubblicita e non sblocca contenuti riservati agli iscritti.

## License

MIT, see [LICENSE](LICENSE).
