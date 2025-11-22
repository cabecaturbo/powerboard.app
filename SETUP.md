# Powerboard.app - Setup Guide

## Quick Start

### Prerequisites

- **Node.js**: v18 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **Expo Go**: Mobile app for testing
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/cabecaturbo/powerboard.app.git
   cd powerboard.app.reactnative
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `i` for iOS simulator / `a` for Android emulator

### Environment Setup

Currently no environment variables are required. When backend integration is added, you'll need:

```bash
# Create .env.local (not committed to git)
EXPO_PUBLIC_API_URL=https://api.powerboard.app
```

### Troubleshooting

#### Metro bundler issues
```bash
npm run start:clear
```

#### Node modules issues
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Expo cache issues
```bash
npx expo start -c
```

### Development Workflow

1. Make changes to files in `src/`
2. Save - changes will hot reload automatically
3. Test on device/simulator
4. Commit changes with descriptive messages

### Building for Production

*(Coming soon - EAS Build setup)*

For now, use Expo Go for testing and development.

## Platform-Specific Setup

### iOS Development

- Requires macOS
- Install Xcode from App Store
- Install CocoaPods: `sudo gem install cocoapods`
- Run: `cd ios && pod install && cd ..`

### Android Development

- Install [Android Studio](https://developer.android.com/studio)
- Set up Android SDK
- Configure environment variables:
  ```bash
  export ANDROID_HOME=$HOME/Library/Android/sdk
  export PATH=$PATH:$ANDROID_HOME/emulator
  export PATH=$PATH:$ANDROID_HOME/tools
  export PATH=$PATH:$ANDROID_HOME/tools/bin
  export PATH=$PATH:$ANDROID_HOME/platform-tools
  ```

## Next Steps

- See [README.md](./README.md) for project overview
- See [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details
- See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines

