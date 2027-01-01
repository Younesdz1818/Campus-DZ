# Campus DZ Web

Browser-native web portal for Campus DZ. It lives in `web/` and does not replace or modify the Android application at the repository root.

## Implemented in the current web build

- Arabic/French interface and RTL/LTR switching.
- Student sign-in using the same 8-digit student number and Firebase Authentication account as Android (`{studentNumber}@campusdz.app`).
- Reads the approval record from `studentApplications/{uid}` and the student profile from `students`.
- Admin recognition through the Firebase custom claim `admin: true`.
- Student home dashboard and digital student-card preview.
- Student profile view; identity fields remain read-only when the student profile is approved, matching the Android app's rule.
- Marketplace listing creation and university-scoped listing display, with new listings submitted as `pending`.
- Lost-and-found report creation and university-scoped display, with new reports submitted as `pending`.
- Library browser and PDF upload wired to the existing Supabase `library-api` Edge Function using the signed-in Firebase ID token.
- Basic admin moderation UI for pending student applications, marketplace listings, and lost-and-found reports.
- Student-to-student marketplace conversations with live message updates, based on the Android app's `marketChats` / `messages` data shape.
- Notifications inbox UI with live updates, currently querying `notifications.userId`.

## Important integration limits

- This is an initial browser port, not yet a verified production release. Firestore rules, Supabase Edge Function CORS settings, and all user roles must be tested against the live project.
- The Firebase Web App configuration still needs the exact `appId` and any other values shown by Firebase Console > Project settings > Your apps > Web app. Do not guess these values.
- University news in Android uses `university_sources.json` plus WordPress/RSS retrieval. Browser-side retrieval needs a server-side proxy/connector to avoid CORS limitations; the web build currently explains this rather than displaying fabricated articles.
- The current digital card is a web preview based on the authenticated profile. It does not yet retrieve private front/back student-card images from the protected Supabase storage function.
- Marketplace chat is ported at the basic text-message level; advanced deal confirmation, seller ratings, image messages, and lost-and-found chat/return workflows still need porting.
- Notifications are connected to a `notifications` collection using `userId`; verify that field against the deployed Firestore schema before production.
- Library favorites/reviews and the remaining Android-only integrations are not yet ported.
- Admin actions depend on the existing Firestore security rules and the authenticated admin custom claim. Never loosen rules just to make a screen work.

## Firebase setup before deployment

1. In Firebase Console, open project `campus-dz-d2a18`.
2. Add a Web app named `Campus DZ Web` if one has not already been registered.
3. Copy the exact Web app configuration, including `appId`, into `web/index.html`.
4. Add the final hosting domain to Authentication > Settings > Authorized domains.
5. Verify Firestore rules and test student/admin accounts.

## Supabase

The web library uses the existing project URL and publishable key configured in the Android source. It calls `/functions/v1/library-api` with the signed-in user's Firebase ID token. Keep the storage buckets private and never put a Supabase service-role key or Firebase service-account private key in browser code.

## Deployment

The repository can be deployed as a static site with `web/` as the root directory (or configured with the repository root and `web/index.html` as the entry point). Do not delete or move the Android Gradle project.
