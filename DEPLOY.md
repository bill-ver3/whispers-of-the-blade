# Deploying *Whispers of the Blade* to GCP / Firebase Free Tier

This project is pre-configured for **Firebase Hosting** + **Google Sign-In Gate** + **Firestore Allowlist & Real-Time Sync** — all on Firebase's free **Spark Plan** (no credit card required).

## 1. Create a Free Firebase Project (2 minutes)

1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Add project** (stays on the free **Spark** plan).
2. Open **Build → Authentication** → click **Get started** → **Sign-in method** → enable **Google** → click **Save**.
3. Open **Build → Firestore Database** → click **Create database** → choose a region near you (e.g. `nam5` or `us-west1`) → start in **Production mode** → click **Create**.
4. Open **Project Settings (gear icon) → General → Your apps** → click the **`</>` (Web)** icon to register a web app (name it `whispers-of-the-blade`).
   - *Note:* When deployed to Firebase Hosting, `public/index.html` automatically loads `/__/firebase/init.json` — no manual key pasting required.

## 2. Add Allowed Google Accounts (30 seconds — Manage Anytime Without Redeploying)

In **Firebase Console → Firestore Database → Data**:

1. Click **Start collection** and set the Collection ID to:
   `allowedUsers`
2. Add **your own** Google account as the first document:
   - **Document ID:** your lowercase Gmail address (e.g. `you@gmail.com`)
   - **Field:** `role` | **Type:** `string` | **Value:** `owner`
3. Click **Add document** to invite your friend:
   - **Document ID:** your friend's lowercase Gmail address (e.g. `friend@gmail.com`)
   - **Field:** `role` | **Type:** `string` | **Value:** `viewer`

- **`owner`** gets full read/write access (Battle Plan resource tracker, checklists, adding/deleting custom whispers) synced across all your devices.
- **`viewer`** gets live **read-only** access (can browse, search, copy quotes, and view your live Battle Plan without editing anything).
- **Revoking or adding someone later:** Just delete or add a document in `allowedUsers` in the Firebase Console — takes effect immediately with zero code changes or redeploys.

## 3. Deploy Hosting + Firestore Rules (1 minute)

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy
```

Firebase will print your live HTTPS URL:
`https://<your-project-id>.web.app`

## Local Preview (No Firebase Required)

Running locally without Firebase config automatically bypasses the login gate and runs in **Local Only** (`localStorage`) mode:

```bash
python3 -m http.server 8000 --directory public
```

If you want to test Google Sign-In + Allowlist on `http://localhost:8000`:
1. Paste your web app config object into `public/firebase-config.js`.
2. Add `localhost` under **Firebase Console → Authentication → Settings → Authorized domains**.
