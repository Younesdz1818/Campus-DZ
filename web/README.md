# Campus DZ Web

This folder contains the first browser-native web portal for Campus DZ. It is separate from the Android Gradle project and reuses the existing Firebase project.

## Current implementation
- Arabic/French interface switch with RTL/LTR direction.
- Student login uses the same identifier as Android: `{8-digit-student-number}@campusdz.app`.
- Firebase Authentication session handling.
- Reads the signed-in student's approval status from `studentApplications/{uid}`.
- Reads the student profile from `students/{studentNumber}`.
- Admin recognition uses the existing Firebase custom claim `admin: true`.
- Admin view lists pending student verification requests (subject to existing Firestore rules).

## Firebase setup required before deployment
1. In Firebase Console, open project `campus-dz-d2a18`.
2. Add a **Web app** in Project settings and copy its web app configuration.
3. Add the final hosting domain to Authentication > Settings > Authorized domains.
4. Confirm the existing Firestore rules permit the intended web operations. Do not loosen rules just to make the UI work.
5. Replace the Firebase configuration in `index.html` with the exact Web app configuration from Firebase Console. The API key is a public client identifier; never put service-account credentials or Admin SDK private keys in this file.

## Next implementation phases
The current commit establishes the web authentication and role-aware entry point. The Android app uses a large JavaScript interface named `CampusBridge` backed by native Firebase and Supabase calls. Those calls must be ported to browser-side Firebase/Supabase services individually; they cannot work by copying the Android HTML alone. The next phases are the digital student card, university news, library, lost-and-found, marketplace, messaging, and full admin workflows.

Keep the Android project at the repository root unchanged.
