## 🎵 MusicRewards Mini-App - Architecture Overview

This document explains the architecture, design decisions, and implementation patterns of the MusicRewards mini-app. It serves as a guide for understanding how the app works internally and how the core features were implemented.

## 1. Tech Stack

Framework: React Native (Expo v54)

Navigation: Expo Router (file-based routing, modals, and tabs)

State Management: Zustand with persistence (AsyncStorage)

Audio Playback: react-native-track-player

Styling: StyleSheet + Glass/Blur effects (expo-blur)

Architecture Pattern: Hook-based business logic, store-centric state management

TypeScript: Strict typing with interfaces for components, stores, and hooks

## 2. Folder Structure
test-app/
├── android/                     # Android native code
├── ios/                         # iOS native code
├── assets/
│   ├── audio/                   # Audio files or references
│   └── images/                  # Artwork and icons
├── src/
│   ├── app/
│   │   ├── (tabs)/              # Tab navigation screens
│   │   │   ├── index.tsx        # Home screen (challenges)
│   │   │   ├── profile.tsx      # Profile screen
│   │   │   └── _layout.tsx      # Tab layout
│   │   ├── (modals)/            # Modal screens
│   │   │   ├── player.tsx       # Full-screen player modal
│   │   │   ├── challenge-detail.tsx # Individual challenge modal
│   │   │   └── _layout.tsx      # Modal stack layout
│   │   └── _layout.tsx           # Root layout
│   ├── components/
│   │   ├── ui/                   # Reusable UI components
│   │   │   ├── GlassCard.tsx
│   │   │   ├── GlassButton.tsx
│   │   │   └── PointsCounter.tsx
│   │   └── challenge/            # Challenge-specific components
│   │       ├── ChallengeCard.tsx
│   │       └── ChallengeList.tsx
│   ├── hooks/                    # Business logic hooks
│   │   ├── useMusicPlayer.ts
│   │   ├── usePointsCounter.ts
│   │   └── useChallenges.ts
│   ├── stores/                   # Zustand stores
│   │   ├── musicStore.ts
│   │   └── userStore.ts
│   ├── services/                 # Audio and playback services
│   │   └── audioService.ts
│   ├── constants/
│   │   └── theme.ts              # Design tokens, colors, spacing
│   └── types/
│       └── index.ts              # TypeScript types
├── package.json
├── tsconfig.json
└── README.md

## 3. Routing & Navigation

Expo Router handles file-based routing automatically.

Tab Navigation: Home screen (index.tsx) and Profile screen (profile.tsx)

Modals: Full-screen player and challenge detail screens

Layouts: _layout.tsx files wrap navigation for tabs and modals

Design Decisions:

Modal stack allows overlay screens without interfering with tabs

Screens are self-contained and auto-registered by file name

Reusable screenOptions for titles, back buttons, and gestures

## 4. State Management

Zustand with persist middleware stores app-wide state:

musicStore → current track, playback state, challenges list

userStore → total points, completed challenges

Selectors used to efficiently subscribe to specific store slices

State persisted via AsyncStorage for app restarts

Design Decisions:

Minimal boilerplate with domain-focused stores

Hooks interact with stores for encapsulated business logic

Avoids prop-drilling, centralizing key data

## 5. Audio Playback

useMusicPlayer hook encapsulates:

Play, pause, seek, resume

Track progress updates

Loading and error states

Uses react-native-track-player for background playback

Throttled updates to avoid excessive store writes

Design Decisions:

Isolated hook for audio logic → reusable across screens

Points earned based on listening progress (>3% threshold)

Errors handled gracefully; UI shows fallback if playback fails

## 6. UI Components

GlassCard: translucent card with blur + gradient effect

GlassButton: button with optional icon, loading, and disabled states

PointsCounter: animated counter updating based on progress

Design Decisions:

Components reusable across the app

Light/dark theme handled via useThemeStore

Animation and visual feedback included for engaging UX

## 7. Points & Challenge Logic

Points proportional to listening progress

Challenges marked complete automatically at ≥99% progress

State persisted to survive app restarts

Throttled updates to reduce unnecessary writes

## 8. Performance Optimizations

useCallback and memo to prevent unnecessary re-renders

Throttled progress updates via refs

Efficient selectors in Zustand stores

Minimal computation inside render methods

## 9. Error Handling

Network/audio errors captured in hooks (error states)

UI shows graceful fallback messages

Points not awarded if playback fails

## 10. Design Tokens & Styling

## 11. Demo Requirements

Navigate through tabs and modals
cd
Play audio, show progress, and earn points

Persist state after app restart

Handle errors (network or audio playback)

## 12. Bonus Features (Optional)

Background playback continuation

Audio interruption handling (phone calls)

Playback speed controls

Audio visualization or crossfade

Animated points counter with particles/confetti

Gesture-based modal navigation

Dark/light theme toggle

Custom toast notifications

Haptic feedback

## 13. References

Expo Router: https://expo.github.io/router/

Zustand: https://github.com/pmndrs/zustand

Track Player: https://github.com/DoubleSymmetry/react-native-track-player

Blur Effects: https://docs.expo.dev/versions/latest/sdk/blur-view/