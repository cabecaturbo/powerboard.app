# Deployment Guide

This document outlines the deployment process for Powerboard.app.

## Current Status

The app is currently in development using Expo Go for testing. Production builds are not yet configured.

## Development Deployment

### Local Development
```bash
npm start
```

This starts the Expo development server and allows testing on physical devices via Expo Go or simulators.

## Production Deployment (Future)

### Option 1: Expo Application Services (EAS)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure build:**
   ```bash
   eas build:configure
   ```

4. **Build for platforms:**
   ```bash
   # iOS
   eas build --platform ios

   # Android
   eas build --platform android

   # Both
   eas build --platform all
   ```

5. **Submit to app stores:**
   ```bash
   eas submit --platform ios
   eas submit --platform android
   ```

### Option 2: Standalone Build

#### iOS (macOS only)

1. Generate native iOS project:
   ```bash
   npx expo prebuild --platform ios
   ```

2. Open in Xcode:
   ```bash
   open ios/*.xcworkspace
   ```

3. Build and archive in Xcode
4. Submit to App Store Connect

#### Android

1. Generate native Android project:
   ```bash
   npx expo prebuild --platform android
   ```

2. Build APK/AAB:
   ```bash
   cd android
   ./gradlew assembleRelease
   ./gradlew bundleRelease
   ```

3. Submit to Google Play Console

## Environment Variables

When backend integration is added, configure environment variables:

```bash
# .env.production
EXPO_PUBLIC_API_URL=https://api.powerboard.app
```

## Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - uses: expo/expo-github-action@v7
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
```

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] App version updated in `app.json`
- [ ] Build number incremented
- [ ] Release notes prepared
- [ ] Screenshots updated
- [ ] App Store / Play Store assets prepared
- [ ] Privacy policy URL set
- [ ] Support URL set

## Backend Integration

Before production deployment:
1. Set up production backend API
2. Update API endpoints in environment variables
3. Test API integration thoroughly
4. Implement error handling
5. Add loading states
6. Configure analytics (if needed)

## Monitoring

Consider integrating:
- **Error Tracking**: Sentry, Bugsnag
- **Analytics**: Firebase Analytics, Amplitude
- **Performance**: Expo Performance Monitoring

## App Store Guidelines

### iOS
- Follow [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Ensure app works without network (graceful degradation)
- Provide privacy policy URL
- Test on various device sizes

### Android
- Follow [Google Play Policies](https://play.google.com/about/developer-content-policy/)
- Ensure app works on Android 6.0+
- Provide privacy policy URL
- Test on various screen sizes

## Versioning

Follow semantic versioning (SemVer):
- **Major**: Breaking changes
- **Minor**: New features (backwards compatible)
- **Patch**: Bug fixes

Update version in:
- `app.json` - `expo.version`
- `package.json` - `version`
- `CHANGELOG.md` - Add new entry

## Support

For deployment questions, see:
- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [React Native Documentation](https://reactnative.dev/)

