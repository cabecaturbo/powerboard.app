# Architecture

This document outlines the architecture and design decisions for Powerboard.app.

## Overview

Powerboard.app is a React Native application built with Expo and TypeScript. It follows a component-based architecture with clear separation of concerns.

## Technology Stack

- **Framework**: React Native (Expo SDK 54)
- **Language**: TypeScript 5.9
- **Navigation**: React Navigation 7
  - Bottom Tabs Navigator (main navigation)
  - Native Stack Navigator (detail screens)
- **State Management**: React Hooks (useState, useContext if needed)
- **Styling**: React Native StyleSheet (no external UI libraries)
- **Icons**: Expo Vector Icons (Ionicons)

## Project Structure

```
powerboard.app.reactnative/
├── App.tsx                  # Root component with navigation setup
├── index.ts                 # Expo entry point
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── FilterChipsRow.tsx    # Horizontal filter chips
│   │   ├── HeaderTabs.tsx        # Tab navigation component
│   │   ├── Logo.tsx              # App logo with colored lines
│   │   ├── NotificationRow.tsx   # Notification list item
│   │   ├── PlayerRankingRow.tsx  # Player ranking list item
│   │   ├── RankingRow.tsx        # Team ranking list item
│   │   └── TrendPill.tsx         # Trend indicator component
│   ├── screens/             # Screen components
│   │   ├── HomeRankingsScreen.tsx    # Main rankings screen
│   │   ├── NotificationsScreen.tsx   # Notifications list
│   │   ├── PlayerDetailScreen.tsx    # Player detail view
│   │   ├── ProfileScreen.tsx         # User profile (placeholder)
│   │   └── TeamDetailScreen.tsx      # Team detail view
│   └── types/               # TypeScript type definitions
│       └── rankings.ts      # Shared types for rankings data
├── assets/                  # Images and icons
└── babel.config.js          # Babel configuration for Reanimated
```

## Navigation Architecture

The app uses a hybrid navigation structure:

```
NavigationContainer
└── Bottom Tab Navigator
    ├── Rankings Tab
    │   └── Stack Navigator
    │       ├── HomeRankingsScreen (default)
    │       ├── PlayerDetailScreen
    │       └── TeamDetailScreen
    ├── Alerts Tab
    │   └── NotificationsScreen
    └── Profile Tab
        └── ProfileScreen
```

## Component Architecture

### Screen Components
- Handle data fetching (currently mock data)
- Manage local state
- Compose UI components
- Handle navigation

### UI Components
- Presentational components (props in, UI out)
- Reusable across screens
- Typed with TypeScript interfaces
- Use StyleSheet for styling

### Types
- Shared TypeScript interfaces
- Data models for rankings, players, teams, notifications

## Design System

### Colors
- **Primary Blue**: `#4169E1` (Royal/Kelly Blue)
- **Accent Gold**: `#F5B800` (Athletic Gold)
- **Highlight Red**: `#FF5757` (Energetic Red)
- **Text Black**: `#000000` (Pure Black)
- **Background White**: `#FFFFFF`
- **Gray Shades**: Various for secondary text and borders

### Typography
- **Headers**: 22px, 800 weight, -0.8 letter-spacing
- **Tabs**: 17px, 800 weight (active), 500 weight (inactive)
- **Player Names**: 17px, 800 weight, -0.3 letter-spacing
- **Body Text**: 13-16px, 400-700 weight
- **Small Text**: 12-13px, 400-600 weight

### Spacing
- Minimal spacing between sections (0-8px)
- Consistent padding (12-16px horizontal)
- Tight, athletic spacing throughout

## Data Flow

Currently using mock data defined in `HomeRankingsScreen.tsx` and `NotificationsScreen.tsx`.

**Future Backend Integration:**
1. Create API service layer (`src/services/api.ts`)
2. Create data hooks (`src/hooks/useRankings.ts`, etc.)
3. Replace mock data with API calls
4. Add error handling and loading states
5. Implement caching if needed

## State Management

Currently using React local state:
- `useState` for screen-level state
- Props for component communication
- Navigation params for passing data between screens

**Future considerations:**
- Context API for global app state if needed
- React Query for server state management
- Zustand or Redux if state becomes complex

## Styling Approach

- StyleSheet objects at the bottom of each component file
- No external UI libraries (keeping it simple)
- Inline styles only when necessary (dynamic values)
- Consistent naming: camelCase for styles

## Testing Strategy

*(To be implemented)*
- Unit tests for utility functions
- Component tests for UI components
- Integration tests for navigation flows
- E2E tests for critical user paths

## Performance Considerations

- FlatList for long lists (already implemented)
- Image optimization for player avatars
- Lazy loading for detail screens (already using stack navigation)
- Code splitting if bundle size grows

## Security

- API keys in environment variables (not committed)
- Input validation for user inputs
- Type safety with TypeScript

## Future Enhancements

- Offline support with local storage
- Push notifications
- Favorites/bookmarking
- Search functionality
- Filters and sorting
- Pull-to-refresh
- Infinite scroll for rankings

