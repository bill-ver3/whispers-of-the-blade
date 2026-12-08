# Whispers of the Blade — William the Younger (Warlock 5)

Interactive D&D 2024 (5e) session companion, dual-voice quote board, *"How'd You Do It?"* fatality reference, and tactical Battle Plan for **William the Younger** (High Elf, Level 5 Hexblade Warlock of House Wolfsbane in *Drakkenheim*).

## Features

- **79 Default Whispers & Fatalities** across 13 categories (Court & Social, Bloodlust, Protective, Spells & Cantrips, Hexblade & Features, Feats & Elven Traits, Fatalities, Drakkenheim Factions, Cal, Kvothe, Hank the Pandy, Party Observations)
- **Live Search & Filtering** with category counts and quick-jump buttons from the Battle Plan
- **Tactical Battle Plan Drawer** (`B` shortcut / `Esc` to close) with interactive session resource pips (Pact Slots, Hexblade's Curse, Magical Cunning, Free Misty Step, Free Bless, Armor of Agathys Temp HP), Short/Long Rest buttons, pre-combat setup checklist, and turn-by-turn combat flow
- **Custom Whispers** with add/delete support
- **Cross-Device Cloud Sync** via **Google Sign-In + Cloud Firestore** (real-time sync + offline persistence), with automatic fallback to `localStorage` when running locally

## Hosting on GCP / Firebase Free Tier

See [DEPLOY.md](./DEPLOY.md) for the 3-minute setup guide using Firebase Hosting + Google Auth + Firestore on the free **Spark Plan**.

## Local Preview

```bash
python3 -m http.server 8000 --directory public
```

Then open `http://localhost:8000` in your browser.
