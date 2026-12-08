# Grimoire Companion — Multi-Character D&D Session Vault

Interactive D&D 2024 (5e) multi-character companion featuring a **Character Selection Roster**, per-character roleplay quote boards, *"How'd You Do It?"* fatality references, and a dockable side-by-side **Tactical Battle Plan**.

Currently includes **William the Younger** (*Whispers of the Blade* — High Elf, Level 5 Hexblade Warlock of House Wolfsbane in *Drakkenheim*), with full support for adding additional characters in-app or as dedicated files under `public/characters/`.

## Features

- **Character Selection Screen:** Lands on a campaign roster after sign-in, with one-click switching (`← Characters`) and an owner-only **New Character** modal to forge additional characters anytime.
- **Data-Driven Character Modules:** William's full profile, 79 whispers/fatalities, 13 categories, and Battle Plan live cleanly in `public/characters/william.js`.
- **Simultaneous Side-by-Side Battle Plan:** Docks smoothly alongside the quote grid on desktop (`lg+`) so you can track slots/checklists and browse or quick-jump quotes simultaneously (`B` shortcut / `Esc` to close).
- **Private Google Sign-In Gate & Cloud Sync:** Managed via Firestore `allowedUsers/{email}` (`owner` read/write or `viewer` read-only) with live multi-character sync across devices and automatic `localStorage` fallback locally.

## Hosting on GCP / Firebase Free Tier

See [DEPLOY.md](./DEPLOY.md) for setup, allowlist management (`allowedUsers`), and `firebase deploy`.

## Local Preview

```bash
python3 -m http.server 8000 --directory public
```

Then open `http://localhost:8000` in your browser.
