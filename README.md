# PokeSpin - TypeScript Version

A Pokemon collection game converted from Swift to TypeScript/React. Spin the slot machine to collect all 18 Pokemon!

## Overview

This is a web-based version of the original iOS PokeSpin app, built with:
- **TypeScript** for type safety
- **React** for the UI
- **Vite** for fast development and building
- **localStorage** for data persistence
- **React Router** for navigation

## Project Structure

```
src/
├── components/          # React components
│   ├── IntroView.tsx           # Welcome screen
│   ├── PokemonCollectionView.tsx  # Pokédex grid view
│   ├── PokemonCellView.tsx     # Individual Pokemon cell
│   ├── SlotMachineView.tsx    # Slot machine game
│   └── SuccessView.tsx        # Pokemon unlock screen
├── model/              # Business logic and data models
│   ├── Constants.ts           # Game constants
│   ├── Pokemon.ts             # Pokemon data models
│   ├── GameStats.ts           # Game statistics manager
│   ├── PokemonManager.ts      # Pokemon storage manager
│   └── NetworkClient.ts      # API client for fetching Pokemon data
└── styles/            # CSS styles
    ├── App.css
    └── colors.ts
```

## Key Differences from Swift Version

### Data Persistence
- **Swift**: Uses SwiftData (Core Data successor) and UserDefaults
- **TypeScript**: Uses localStorage for both game stats and Pokemon data

### UI Framework
- **Swift**: SwiftUI with declarative views
- **TypeScript**: React with functional components and hooks

### State Management
- **Swift**: `@State`, `@Binding`, and singleton pattern
- **TypeScript**: React hooks (`useState`, `useEffect`) and singleton classes

### Navigation
- **Swift**: NavigationView and NavigationLink
- **TypeScript**: React Router with BrowserRouter

## Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Features

- **Slot Machine Game**: Spin to win and unlock Pokemon
- **Energy System**: Regenerates 1 energy per hour (max 5)
- **Game Statistics**: Track spins, wins, losses, and win rate
- **Pokemon Collection**: View your collected Pokemon in a grid
- **Pokemon API Integration**: Fetches Pokemon data from PokeAPI when unlocked

## TypeScript Learning Notes

### Type Safety
- All functions and variables have explicit types
- Interfaces define data structures (Pokemon, PokemonDTO)
- TypeScript catches errors at compile time

### Classes vs Functions
- Models use classes (GameStats, PokemonManager, NetworkClient)
- Components use functional components with hooks
- Singleton pattern implemented with static `getInstance()`

### Async/Await
- Network requests use async/await instead of Swift's async/await
- Error handling with try/catch blocks

### State Management
- React hooks replace SwiftUI's `@State` and `@Binding`
- `useState` for component state
- `useEffect` for side effects and lifecycle

### Persistence
- localStorage API replaces UserDefaults and SwiftData
- JSON serialization for complex objects
- Manual save/load operations

## API Integration

The app fetches Pokemon data from [PokeAPI](https://pokeapi.co):
- Endpoint: `https://pokeapi.co/api/v2/pokemon/{id}`
- Returns Pokemon details (name, weight, height, base experience)

## Image Assets

Pokemon images should be placed in `public/images/` directory:
- Format: `{pokemonNumber}.png` (e.g., `1.png`, `2.png`, etc.)
- The app will attempt to load these images when displaying Pokemon

## Development Tips

1. **TypeScript Errors**: The compiler will catch type errors before runtime
2. **Hot Reload**: Vite provides instant updates during development
3. **React DevTools**: Install the browser extension for debugging
4. **localStorage**: Use browser DevTools > Application > Local Storage to inspect data

## Converting Swift Concepts to TypeScript

| Swift Concept | TypeScript Equivalent |
|--------------|----------------------|
| `@State` | `useState()` hook |
| `@Binding` | Props with callback functions |
| `@Environment` | React Context or props |
| `UserDefaults` | `localStorage` |
| `SwiftData` | `localStorage` with JSON |
| `URLSession` | `fetch()` API |
| `async/await` | `async/await` (same syntax!) |
| `struct` | `interface` or `type` |
| `class` | `class` (similar) |
| `enum` | `enum` or union types |
| `Optional<T>` | `T | null` or `T | undefined` |

## License

Same as the original Swift project.
