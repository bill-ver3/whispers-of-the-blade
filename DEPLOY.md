# Deploying *Whispers of the Blade* to GCP / Firebase Free Tier

This project is pre-configured for **Firebase Hosting** + **Google Sign-In** + **Cloud Firestore** real-time cross-device sync — all on Firebase's free **Spark Plan** (no credit card required).

## 1. Create a Free Firebase Project (2 minutes)

1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Add project** (stays on the free **Spark** plan).
2. In the left sidebar, open **Build → Authentication** → click **Get started** → **Sign-in method** → enable **Google** → click **Save**.
3. Open **Build → Firestore Database** → click **Create database** → choose a region near you (e.g. `nam5` or `us-west1`) → start in **Production mode** → click **Create**.
4. Open **Project Settings (gear icon) → General → Your apps** → click the **`</>` (Web)** icon to register a web app (name it `whispers-of-the-blade`).
   - *Note:* When deployed to Firebase Hosting, `public/index.html` automatically loads `/__/firebase/init.json` — you do **not** need to paste your config into `public/firebase-config.js` unless you want Google Sign-In while running locally via `python3 -m http.server`.

## 2. Deploy Hosting + Firestore Rules (1 minute)

Install the Firebase CLI (requires Node.js):

```bash
npm install -g firebase-tools
```

From inside the `whispers-of-the-blade/` directory:

```bash
# 1. Sign in to Google / Firebase
firebase login

# 2. Link this folder to your new Firebase project (select it and set alias to "default")
firebase use --add

# 3. Deploy both Hosting and Firestore Security Rules
firebase deploy
```

Firebase will print your live HTTPS URL:
`https://<your-project-id>.web.app`

Open that URL on your laptop and phone, click **Sync** in the header, and sign in with the same Google account. Any Pact Slot spent, Long Rest taken, or custom whisper added will sync in real time across devices (and queue offline if cell signal drops at the table).

## Optional: Lock Access Strictly to Your Own Google Email

By default, `firestore.rules` scopes each signed-in user to their own private document (`/users/{uid}`). If you want to prevent anyone else from even creating their own doc in your database, uncomment the email line in `firestore.rules` and replace it with your Google address, then run:

```bash
firebase deploy --only firestore:rules
```

## Local Preview (No Firebase Required)

You can always preview locally without Firebase — the app automatically stays in **Local Only** (`localStorage`) mode:

```bash
python3 -m http.server 8000 --directory public
```

If you want to test Google Sign-In on `http://localhost:8000`:
1. Paste your web app config object into `public/firebase-config.js`.
2. Add `localhost` under **Firebase Console → Authentication → Settings → Authorized domains**.
