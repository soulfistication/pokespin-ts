# Swift to TypeScript Conversion Summary

This document summarizes the conversion of the PokeSpin iOS app from Swift/SwiftUI to TypeScript/React.

## Architecture Changes

### Data Layer
- **Swift**: SwiftData (Core Data successor) for Pokemon persistence, UserDefaults for game stats
- **TypeScript**: localStorage for both Pokemon and game stats (JSON serialization)

### UI Framework
- **Swift**: SwiftUI with declarative views
- **TypeScript**: React with functional components and hooks

### State Management
- **Swift**: `@State`, `@Binding`, `@Environment`, singleton pattern
- **TypeScript**: React hooks (`useState`, `useEffect`), singleton classes

### Navigation
- **Swift**: NavigationView, NavigationLink
- **TypeScript**: React Router (BrowserRouter, Routes, Route)

## File-by-File Conversion

### Models

| Swift File | TypeScript File | Key Changes |
|------------|----------------|-------------|
| `Pokemon.swift` | `Pokemon.ts` | `@Model` → `interface`, `struct` → `interface` |
| `GameStats.swift` | `GameStats.ts` | `UserDefaults` → `localStorage`, singleton pattern maintained |
| `PokemonManager.swift` | `PokemonManager.ts` | `SwiftData` → `localStorage`, static methods maintained |
| `NetworkClient.swift` | `NetworkClient.ts` | `URLSession` → `fetch()`, async/await syntax similar |
| `Constants.swift` | `Constants.ts` | `struct` → `const object` |

### Views

| Swift File | TypeScript File | Key Changes |
|------------|----------------|-------------|
| `ContentView.swift` | `App.tsx` | Simple wrapper → Router setup |
| `IntroView.swift` | `IntroView.tsx` | `@State` → `useState`, `NavigationLink` → `useNavigate` |
| `PokemonCollectionView.swift` | `PokemonCollectionView.tsx` | `LazyVGrid` → CSS Grid, `@State` → `useState` |
| `PokemonCellView.swift` | `PokemonCellView.tsx` | `Image` → `<img>`, computed properties → functions |
| `SlotMachineView.swift` | `SlotMachineView.tsx` | `ScrollViewReader` → `scrollIntoView`, `DispatchQueue` → `setTimeout` |
| `SuccessView.swift` | `SuccessView.tsx` | `.task` → `useEffect`, `@MainActor` → React's automatic batching |

## Key TypeScript Concepts Used

### 1. Type Safety
```typescript
// Explicit types everywhere
interface Pokemon {
  id: number;
  name: string;
  // ...
}
```

### 2. React Hooks
```typescript
// useState replaces @State
const [count, setCount] = useState(0);

// useEffect replaces onAppear, task modifiers
useEffect(() => {
  // Side effects
}, [dependencies]);
```

### 3. Async/Await
```typescript
// Similar to Swift's async/await
async function loadData() {
  const data = await fetch(url);
  return data.json();
}
```

### 4. Classes and Singletons
```typescript
// Singleton pattern (like Swift)
class GameStats {
  private static instance: GameStats;
  static getInstance(): GameStats {
    if (!GameStats.instance) {
      GameStats.instance = new GameStats();
    }
    return GameStats.instance;
  }
}
```

### 5. localStorage API
```typescript
// Replaces UserDefaults
localStorage.setItem('key', JSON.stringify(data));
const data = JSON.parse(localStorage.getItem('key') || '{}');
```

## Swift → TypeScript Mapping

| Swift | TypeScript |
|-------|------------|
| `var` / `let` | `let` / `const` |
| `func` | `function` or arrow functions |
| `struct` | `interface` or `type` |
| `class` | `class` (similar) |
| `enum` | `enum` or union types |
| `Optional<T>` | `T \| null` or `T \| undefined` |
| `@State` | `useState()` |
| `@Binding` | Props with callbacks |
| `@Environment` | React Context or props |
| `UserDefaults` | `localStorage` |
| `URLSession` | `fetch()` |
| `DispatchQueue.main.asyncAfter` | `setTimeout` |
| `withAnimation` | CSS transitions or React animations |

## Differences in Behavior

1. **Persistence**: localStorage persists across browser sessions (like UserDefaults), but data is stored as JSON strings
2. **Energy Regeneration**: Still works the same way (1 per hour), calculated on access
3. **Network Requests**: Uses browser's fetch API instead of URLSession
4. **Animations**: CSS transitions and React state updates instead of SwiftUI animations
5. **Images**: Requires manual setup in `public/images/` directory

## Testing the Conversion

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Test features:
   - View intro screen
   - Navigate to Pokédex
   - Spin slot machine
   - Win and unlock Pokemon
   - View statistics
   - Reset progress

## Learning Resources for Swift Developers

- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **React Documentation**: https://react.dev/
- **React Hooks**: https://react.dev/reference/react
- **localStorage API**: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

## Notes

- All TypeScript code is strictly typed
- React components use functional components (modern React pattern)
- localStorage is synchronous (unlike async SwiftData)
- Error handling uses try/catch (similar to Swift)
- The app works as a Single Page Application (SPA)
