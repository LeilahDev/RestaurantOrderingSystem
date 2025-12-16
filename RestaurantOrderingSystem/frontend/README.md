# Tech Savannah Restaurant - React Native Frontend

🇰🇪 Authentic Kenyan Cuisine Ordering App

## Features

- 🍽️ Browse authentic Kenyan menu with food emojis
- 🛒 Add items to cart with quantity controls
- 👁️ View/hide cart functionality
- 📱 Customer details form with validation
- ✅ Order placement with success notifications
- 🎨 Beautiful UI matching web design

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on different platforms:**
   - **Web:** `npm run web`
   - **Android:** `npm run android` (requires Android Studio/emulator)
   - **iOS:** `npm run ios` (requires Xcode, macOS only)

## Backend Requirements

Make sure the Spring Boot backend is running at `http://localhost:8080`

## Food Items Supported

The app includes images and emojis for:
- Nyama Choma
-  Ugali & Githeri
-  Irio, Mukimo & Bhajia
- Samosa
-  Mandazi
-  Chamachanga
-  Chapati
-  Sukuma Wiki
-  Pilau
- Chai

## Tech Stack

- React Native with Expo
- Async Storage for cart persistence
- Fetch API for backend communication
- Custom styling with Kenyan theme colors

## Troubleshooting

If you encounter dependency issues, try:
```bash
npm install --force
```

For Android builds, ensure you have Android SDK installed and configured.