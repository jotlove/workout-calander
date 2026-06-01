# Workout Calendar

A React Native (Expo) app for iOS and Android that logs strength-training style workouts by date. Browse history on a calendar, open any day to view exercises, and add or edit entries with sets, reps, optional weight, and notes. **Everything is stored locally** with SQLite via `expo-sqlite`—no cloud, backend, or remote database.

## Features

- Month calendar with dots on days that have logged exercises
- Per-day list of exercises; tap to edit
- Add / edit / delete exercises with validation
- Local SQLite persistence (WAL mode, indexed by date)
- Full-screen **App Open** ad (Google AdMob) when the app launches and when it returns from the background

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** (bundled with Node)
- **iOS**: Xcode and a simulator or physical device (macOS only for simulator)
- **Android**: Android Studio with an emulator or a USB-debugged device

For physical devices you can use **Expo Go** from the App Store / Play Store while developing.

## Setup

```bash
cd workout-calendar
npm install
```

## Run the app

Start the Metro bundler:

```bash
npm start
```

Then:

- **iOS simulator**: press `i` in the terminal, or run `npm run ios`
- **Android emulator**: press `a`, or run `npm run android`

If prompted, install the Expo CLI / dev tools as suggested in the terminal.

## Project layout

| Path | Purpose |
|------|---------|
| `App.tsx` | Root providers (safe area + database gate + navigation) |
| `src/db/database.ts` | Opens SQLite DB and applies schema |
| `src/db/workoutRepository.ts` | CRUD for workout rows |
| `src/context/DatabaseContext.tsx` | Shows loading until DB is ready |
| `src/navigation/RootNavigator.tsx` | Stack: Calendar → Day → Exercise editor |
| `src/screens/` | Calendar, day list, and exercise form screens |
| `src/components/` | Reusable UI (calendar wrapper, buttons, fields, cards) |
| `src/types/workout.ts` | Shared TypeScript types |

## Data model

Table `workout_exercises`:

- `date` — `YYYY-MM-DD` (local calendar day)
- `exercise_name`, `sets`, `reps_per_set`
- `weight`, `notes` — optional text
- `sort_order` — stable ordering within a day

## Dependencies (high level)

- **expo** / **react-native** — app shell
- **expo-sqlite** — on-device SQL storage
- **@react-navigation/native** + **native-stack** — navigation
- **react-native-calendars** — calendar UI
- **react-native-safe-area-context** — safe areas on notched devices

## Ads (beta / production)

Ads use **Google AdMob** via `react-native-google-mobile-ads`. They run only in a **development or release build** on a device—not in **Expo Go**.

- **Test ads** are used automatically in `__DEV__` builds.
- Before release, create an [AdMob](https://admob.google.com/) app, add **App Open** ad units, and set your unit IDs in `src/ads/adUnits.ts`. Update `app.json` plugin `androidAppId` / `iosAppId` to your real AdMob **application** IDs (not ad unit IDs).

After changing native ad config, rebuild:

```bash
npx expo prebuild
npx expo run:ios --device
# or
npx expo run:android
```

## Troubleshooting

- **Metro cache issues**: `npx expo start -c`
- **iOS build errors**: open `ios` folder only if you run `npx expo prebuild`; this template uses **managed Expo**—prefer `expo run:ios` after prebuild if you eject to bare workflow later.

## License

Private / use as you like for personal projects.
