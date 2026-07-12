# CS Master Academy — Admin Console

This is a real, working Next.js + Firebase codebase — not a mockup. Every button
here does a real Firestore read/write. It won't do anything until you connect
it to your own Firebase project (a few minutes, free tier is enough).

## What's built so far

- Admin login (Firebase Auth email/password), gated by an `admin` role in Firestore
- Dashboard with live counts pulled from Firestore
- Courses: full CRUD (add/edit/delete CS Executive subjects, grouped, priced)
- Students: live list of everyone who signs up on the (not-yet-built) public site
- Announcements: post/delete, shown newest first

## Not built yet (next modules)

The public student-facing site (home page, course purchase flow, video player,
tests, Razorpay payments) and the rest of the admin panel (coupons, sales
analytics, video/PDF upload) — say the word and we build the next one.

## 1. Create your Firebase project

1. Go to https://console.firebase.google.com → **Add project** → name it (e.g. `cs-master-academy`).
2. In the project, go to **Build → Authentication → Get started**, enable the **Email/Password** sign-in method.
3. Go to **Build → Firestore Database → Create database** (start in production mode).
4. Go to **Project settings → General**, scroll to "Your apps", click the **</>** (web) icon, register an app (no need for Firebase Hosting yet), and copy the `firebaseConfig` values.

## 2. Configure this project

```bash
cp .env.local.example .env.local
```

Paste the values from step 1 into `.env.local`.

## 3. Deploy Firestore rules

Install the Firebase CLI once, then deploy the included `firestore.rules`:

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # select your project, keep default file names
firebase deploy --only firestore:rules
```

## 4. Create your first admin account

Firestore rules only let signed-in accounts with `role: "admin"` into the
console, and admin accounts aren't self-signup — you create the first one by hand:

1. In Firebase Console → **Authentication → Users → Add user**, create yourself with an email + password.
2. Copy the generated **User UID**.
3. In **Firestore Database**, create a collection called `users`, add a document with that UID as the **Document ID**, with fields:
   - `name` (string) — your name
   - `email` (string) — same email as the auth account
   - `role` (string) — `admin`

## 5. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000/admin/login and sign in with the account from step 4.

## 6. Deploy for real

Easiest path is Vercel (built by the Next.js team, free tier):

```bash
npm install -g vercel
vercel
```

Add the same `NEXT_PUBLIC_FIREBASE_*` env vars in the Vercel project settings.

## Wrapping as a mobile app later

Once the public site is built, the fastest path to real iOS/Android apps from
this same codebase is [Capacitor](https://capacitorjs.com/) — it wraps the
built Next.js site in a native shell so it can go on the App Store / Play
Store without a rewrite.
