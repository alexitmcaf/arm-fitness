# ARM FITNESS 1.7 · English
## Upgrade from 1.6.1
1. Open the existing iPhone app. Choose Data → Export JSON and save the file privately. Never commit this file. Keep the old installation and its storage.
2. In the arm-fitness Supabase project open SQL Editor and run upgrade.sql. The existing arm_backups table and users are unchanged. Only brand new projects also need schema.sql first.
3. Upload this release to the same GitHub repository root in one commit, keeping public/ intact. Vercel uses build.mjs, the public output directory and the existing SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY. Never put a service key in the client.
4. Keep the same production URL and Home Screen icon. Open online, close and reopen if the cached version appears. Verify v1.7. The old GitHub Pages app, previews and older deployments are independent and do not gain this login screen.
5. Sign in with the existing Supabase Auth email and password. Check Remember me only on a trusted device. Launch requires internet to verify the account. Once unlocked, workouts work offline and sync on reconnect while the app is open or after the next sign-in.
6. On the device that holds earlier records, confirm the import only for the account that owns those workouts. If skipped, use Data → Import earlier workouts. The original unassigned IndexedDB record stays intact. The first accepted import assigns it on this device. On shared devices do this before letting anyone else sign in. Other origins or browser profiles require JSON transfer. Import JSON and Restore REPLACE the synced log. Export first.
7. Wait for Synced. Sign in on a second device and check History. Verify an edit, an offline edit followed by reconnection, manual backup, and Sign out. Avoid editing the same account in multiple tabs on one device.
## Operation
Edits save locally, then sync after about a second. Foreground checks run every 20 seconds and on return. Each account has one current log, 24 workout slots and one measurement per date. Concurrent edits merge by slot and date. Conflicts ask which entry to keep and save manual copies of both versions before publishing the resolution. Timers are device-specific. Delete synced data clears the active log across devices. Backups are independent.
Supabase row-level policies restrict cloud records to the authenticated owner. The static client and images are public. Local caches and remembered credentials are browser storage, not an encrypted vault. Sign out locks the UI and retains unsynced records for the next login. Use a device passcode and avoid shared profiles.
## Checks
Run node test.mjs from the root. Uses mock browser and network objects. No real Supabase account required.
