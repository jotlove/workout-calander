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

### iPhone (USB) — recommended workflow

Debug builds **do not include JavaScript in the .ipa**; they load it from Metro on your Mac. If Metro is not running (or the phone cannot reach it), the app looks broken.

**One-time native rebuild** (after adding libraries like ads or IAP):

```bash
npm install
npx expo prebuild
cd ios && pod install && cd ..
npm run ios:device
```

**Every day** (JavaScript-only changes):

```bash
npm run start:tunnel
```

Leave that terminal open. On the iPhone, open **workout-calendar** from the home screen. When iOS asks to allow **local network** access, tap **Allow**. If the dev menu appears, the phone is connected.

**Works without Metro** (standalone test build):

```bash
npm run ios:release
```

### Simulator / Android

```bash
npm start
```

- **iOS simulator**: press `i`, or `npm run ios`
- **Android emulator**: press `a`, or `npm run android`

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

### Ad-free purchase

Users can buy a **one-time, non-consumable** “Remove ads” product via **expo-iap** (Calendar → **Remove ads**).

1. In [App Store Connect](https://appstoreconnect.apple.com/) and [Google Play Console](https://play.google.com/console/), create an in-app product with ID:
   `com.lovejot02.workoutcalendar.adfree` (must match `src/iap/productIds.ts`).
2. Type: **non-consumable** (iOS) / **one-time product** (Android).
3. Use a **sandbox** Apple ID or Play license tester to try purchases before release.
4. Entitlement is stored locally on the device (`AsyncStorage`); **Restore purchase** re-checks the store account.

After changing native ad or IAP config, rebuild:

```bash
npx expo prebuild
npx expo run:ios --device
# or
npx expo run:android
```

## Troubleshooting

- **Metro cache issues**: `npx expo start -c`
- **Build succeeds but CLI says “failed to launch” / “not explicitly trusted”**: The app **installed** but iOS blocked opening it. On the iPhone: **Settings → General → VPN & Device Management** → your developer profile → **Trust**. Then open the app from the home screen.
- **App opens to a red/blank error about the development server**: Run `npm run start:tunnel` on your Mac, allow **local network** on the iPhone, then force-quit and reopen the app.
- **Developer Mode**: **Settings → Privacy & Security → Developer Mode** must be **On** (restart if prompted).
- **`xcodebuild` exit code 70 — “iOS 26.5 is not installed”** (physical iPhone): Xcode has the SDK but not the **device support** for your phone’s OS. Fix:
  1. Connect the iPhone via USB and unlock it.
  2. Open **Xcode → Settings → Components** (or **Platforms** on older Xcode).
  3. Download **iOS 26.5** (or let Xcode install support when you open **Window → Devices and Simulators** with the phone connected).
  4. Update **Xcode** from the App Store if no 26.5 component appears.
  5. Retry: `npx expo run:ios --device`
- **iOS build errors**: open `ios/workoutcalendar.xcworkspace` in Xcode and press **Run**—Xcode often downloads missing device support automatically.

## License

Private / use as you like for personal projects.
