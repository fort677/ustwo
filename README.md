# Us Two (public version)

A private little app for two people, for partners or best friends: moods, a question of the day, letters with voice notes, a love jar (a note jar for friends), songs, photo memories, nine games, a spin-the-wheel for date ideas, a date planner with reminders, daydreams, daily stickers and reminders.

One account can be in several spaces (say, one with a partner and others with friends) and switch between them with the **Spaces** button at the top.

Anyone can sign up. Each person starts a **space** or joins one with a six-letter **invite code**. A space holds two people, and only they can see what's inside.

- `index.html`: the landing page
- `app/`: the app itself
- `js/skins.js`: the eleven themes (Pink, Dark, White, Lavender, Rose gold, Midnight blue, Vampire, Gothic, Sunset pop, Ocean, Lime fizz), shared by both

It runs on **GitHub Pages** (the website) with **Firebase** (sign-in and the database). Setup takes about 20 minutes and you only do it once.

> This uses its own Firebase project, separate from the private `us-two` app, so the two never mix.
>
> **Already done for fort677:** the Firebase project `ustwo-public` is set up (Google and email sign-in, Firestore in europe-west1, the rules published, `fort677.github.io` authorised) and its settings are in `app/config.js`. The steps below are for anyone making their own copy.

---

## Part 1: Firebase

1. Go to **console.firebase.google.com** and click **Create a project**. Name it something like `ustwo-public`. You can turn Google Analytics off.
2. **Add a web app:** click the **`</>`** (Web) icon, give it a nickname, leave "Firebase Hosting" unticked, and click **Register app**.
3. Copy the values inside `const firebaseConfig = { ... }` and paste them into **`app/config.js`** in place of each `PASTE_…` placeholder.
4. **Turn on sign-in:** go to **Build → Authentication → Get started → Sign-in method** and enable **Google** and **Email/Password**.
5. **Create the database:** go to **Build → Firestore Database → Create database**. Pick a location (`europe-west` is good for Nigeria) and choose **production mode**.
6. **Lock it down:** open the **Rules** tab, delete everything there, paste in the contents of **`firestore.rules`** from this repo, and click **Publish**.

## Part 2: GitHub Pages

1. In this repo, go to **Settings → Pages**.
2. Set **Source** to **Deploy from a branch**, **Branch** to **main**, folder **/ (root)**, and click **Save**.
3. After a minute or two the site is live:
   - Landing page: `https://fort677.github.io/ustwo/`
   - App: `https://fort677.github.io/ustwo/app/`

## Part 3: Let the website use Firebase sign-in

In Firebase, go to **Authentication → Settings → Authorized domains → Add domain** and add `fort677.github.io`.

---

## How people use it

1. Open the landing page and tap **Start your space**.
2. Sign up with Google or email.
3. Choose **My partner** or **A friend**, then **Create my space**. The app shows a code like `K7TQ2M`.
4. Tap **Send invite link** to share it. The other person signs up, then types the code or taps the link, and they're paired.

In the **Us** tab each person can see the invite code, switch the space between partners and friends, or leave the space.

**Friends mode** hides the flirty bits (the "Horny" mood, Send a kiss, the Flirty question cards) and swaps in friend wording and questions.

## Good to know

- **Cost:** Firebase's free plan allows tens of thousands of reads and writes a day and 1 GB of stored data, shared by everyone who uses your copy. That's plenty for a few dozen active pairs. If it gets popular, check **Usage** in the Firebase console. Photos are shrunk before saving to keep within the limit.
- **Privacy:** the rules in `firestore.rules` make sure only the two members of a space can read or write anything in it. Invite codes can be looked up one at a time but never listed.
- **Notifications** arrive while the app is open or was recently open. If the phone has fully closed it, they won't come through.
- **The `apiKey` in config.js is not a password.** It's meant to be public. The rules protect the data.

## Open it in VS Code

**File → Open Folder…**, choose this folder, then right-click `index.html` → **Open with Live Server** (install the Live Server extension first). The app needs your Firebase settings in `app/config.js` before sign-in works.

---

Made with love in Lagos by Fortune Amadiugo.
