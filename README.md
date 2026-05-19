# BluePulse Music

BluePulse is now a cloud-ready music streaming MVP. It still runs locally with the built-in demo data, and it can switch to Firebase for real multi-user login, cloud uploads, playlists, follows, charts, and offline shell caching.

## Run Locally

Open `index.html` directly in a browser. In local mode, demo accounts still work:

```text
admin / admin123
artist / artist123
user / user123
```

## Enable Cloud Mode

1. Create a Firebase project.
2. Enable Authentication with Email/Password.
3. Enable Cloud Firestore.
4. Enable Cloud Storage.
5. Copy your Firebase web config into `firebase-config.js`.
6. Set:

```js
window.BLUEPULSE_CLOUD_ENABLED = true;
```

For a template, see `firebase-config.example.js`.

## Deploy Firebase

Install the Firebase CLI on a machine with Node.js:

```powershell
npm install -g firebase-tools
firebase login
firebase use YOUR_PROJECT_ID
firebase deploy --only firestore:rules,firestore:indexes,storage,hosting
```

For backend chart aggregation and admin role management:

```powershell
cd functions
npm install
cd ..
firebase deploy --only functions
```

## Production Data Flow

- `users/{uid}` stores role and profile.
- `artists/{artistId}` stores artist ownership and follower counts.
- `tracks/{trackId}` stores public track metadata and Storage URLs.
- `users/{uid}/playlists/{playlistId}` isolates playlists per user.
- `users/{uid}/follows/{artistId}` isolates follows per user.
- `tracks/{trackId}/listenEvents/{eventId}` feeds Cloud Functions chart counters.

Uploads are stored under:

```text
artists/{artistUid}/tracks/{trackId}/source/{fileName}
```

That path prevents artists from overwriting each other's files.

## Google Play Path

The current build is a PWA. To ship on Google Play, wrap the deployed HTTPS app as a Trusted Web Activity or port the same Firebase logic to React Native/Kotlin.

Production checklist:

- Publish as Android App Bundle `.aab`.
- Target Android 15/API 35 or newer for new Google Play submissions.
- Use Play App Signing.
- Add privacy policy and data safety form.
- Only host music you own or have distribution rights for.
- Add moderation before allowing public user uploads.

## Not Yet Spotify-Scale

This is the production-shaped MVP layer. True Spotify-scale still needs transcoding to HLS/AAC, CDN tokenization, abuse moderation, royalty/accounting systems, recommendations service, push notifications, billing, observability, and legal music licensing.
