# Tech Savannah Frontend (React Native)

This is a minimal Expo React Native scaffold for the Tech Savannah Kenyan Restaurant ordering app.

## Prerequisites
- Node.js 18+ (or LTS)
- npm or yarn
- Expo CLI (optional but recommended): `npm install -g expo-cli`

## Install & Run

```bash
cd frontend
npm install
npm start
# or with expo
npx expo start
```

Open the app in Expo Go (mobile) or run on an emulator.

## Notes
- The frontend expects the backend API at `http://localhost:8080/api` by default. On a physical device you may need to set the `BASE_URL` environment variable to your machine IP, e.g., `http://192.168.1.10:8080/api`.
 - The frontend expects the backend API at `http://localhost:8080/api` by default. On a physical device you may need to set the `BASE_URL` environment variable to your machine IP, e.g., `http://192.168.1.10:8080/api`.
- To install navigation and native dependencies (Expo managed workflow) run:

```bash
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler @react-native-async-storage/async-storage
```

Expo usually handles linking native dependencies automatically; after installing, run:

```bash
npx expo prebuild   # only if you need native builds
npx expo start
```

If you run on a physical device, use the LAN option in Expo and ensure your backend is reachable from the device (use machine IP instead of localhost).
- Basic components implemented:
  - `MenuBrowser` - fetches `/menu` and lists items
  - `Cart` - manage items, place order (creates order then posts items)
  - `OrderConfirmation` - shows order id and status
- This is a minimal scaffold to integrate with the backend; you can extend with navigation, styling, and offline storage.

## Next Steps
- Add React Navigation for proper routing
- Add user authentication if required
- Improve styling with UI library (React Native Paper / NativeBase)
- Persist cart using AsyncStorage

