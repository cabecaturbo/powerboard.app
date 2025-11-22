# Powerboard.app

A modern NBA power rankings React Native app built with Expo and TypeScript, featuring a bold athletic design inspired by Nike and Bleacher Report.

## 🏀 Features

- **NBA Rankings**: View team and player power rankings with real-time trends
- **Player Details**: Tap any player to view detailed stats and information
- **Team Details**: Tap any team to view team statistics and performance
- **Notifications**: Stay updated with NBA alerts and updates
- **Modern UI**: Clean, athletic design with bold typography and minimal spacing
- **Type-Safe**: Built with TypeScript for better developer experience

## 📱 Screenshots

*(Add screenshots here once app is deployed)*

## 🚀 Getting Started

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/cabecaturbo/powerboard.app.git
   cd powerboard.app.reactnative
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

### Prerequisites

- Node.js 18+ installed
- Expo Go app on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- Or iOS Simulator / Android Emulator

## 🏗️ Project Structure

```
powerboard.app.reactnative/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── FilterChipsRow.tsx
│   │   ├── HeaderTabs.tsx
│   │   ├── Logo.tsx
│   │   ├── NotificationRow.tsx
│   │   ├── PlayerRankingRow.tsx
│   │   ├── RankingRow.tsx
│   │   └── TrendPill.tsx
│   ├── screens/             # Screen components
│   │   ├── HomeRankingsScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   ├── PlayerDetailScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── TeamDetailScreen.tsx
│   └── types/               # TypeScript type definitions
│       └── rankings.ts
├── App.tsx                  # Main app entry point with navigation
├── assets/                  # Images and icons
├── babel.config.js          # Babel configuration
├── index.ts                 # Expo entry point
└── package.json             # Dependencies and scripts
```

## 🛠️ Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation (Bottom Tabs + Stack Navigator)
- **Icons**: Expo Vector Icons (Ionicons)
- **State Management**: React Hooks (useState)
- **Styling**: React Native StyleSheet

## 📦 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

## 🎨 Design System

The app follows a bold, athletic design inspired by Nike and Bleacher Report:

- **Colors**:
  - Primary: Royal Blue (#4169E1)
  - Accent: Athletic Gold (#F5B800)
  - Highlight: Energetic Red (#FF5757)
  - Text: Pure Black (#000000)
  - Background: White (#FFFFFF)

- **Typography**:
  - Headers: Extra Bold (800 weight), condensed letter-spacing
  - Body: Medium to Semi-Bold (500-700 weight)
  - Small text: Regular to Medium (400-500 weight)

- **Spacing**:
  - Minimal gaps between sections
  - Tight, athletic spacing throughout
  - Strategic white space

## 🔧 Development

### Adding New Features

1. Create components in `src/components/`
2. Add screens in `src/screens/`
3. Define types in `src/types/`
4. Update navigation in `App.tsx`

### Code Style

- Use functional components with hooks
- TypeScript for all files
- StyleSheet for styling (no external UI libraries)
- Follow existing component patterns

## 🔌 Backend Integration

Currently using mock data. To integrate with your backend API:

1. Replace mock data arrays in `src/screens/HomeRankingsScreen.tsx`
2. Update types in `src/types/rankings.ts` as needed
3. Add API service layer (recommended: `src/services/api.ts`)
4. Implement data fetching with React hooks

Example API integration structure:
```
src/
  ├── services/
  │   └── api.ts          # API client and endpoints
  ├── hooks/
  │   ├── useRankings.ts  # Rankings data hook
  │   └── usePlayer.ts    # Player data hook
```

## 🏗️ Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture documentation.

## 📝 License

MIT License - see [LICENSE](./LICENSE) file for details.

## 📋 Changelog

See [CHANGELOG.md](./CHANGELOG.md) for a detailed history of changes.

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📧 Contact

For questions or issues, please open an issue on GitHub.

---

Built with ❤️ using Expo and React Native

