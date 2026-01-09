# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Pokemon images:**
   
   The app expects Pokemon images in `public/images/` directory. You can copy the images from the original Swift project:
   
   - Copy images from `PokeSpin/Assets.xcassets/{1-18}.imageset/*.png` 
   - Rename them to `{1-18}.png` and place in `public/images/`
   
   Or create a simple script to do this (on macOS/Linux):
   ```bash
   mkdir -p public/images
   for i in {1..18}; do
     if [ -f "PokeSpin/Assets.xcassets/${i}.imageset/${i}@2x.png" ]; then
       cp "PokeSpin/Assets.xcassets/${i}.imageset/${i}@2x.png" "public/images/${i}.png"
     fi
   done
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   Navigate to `http://localhost:5173`

## Project Structure

- `src/` - TypeScript source code
- `public/` - Static assets (images, etc.)
- `dist/` - Build output (generated)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service.

## TypeScript Learning Resources

As a Swift developer learning TypeScript, here are key concepts:

1. **Types**: TypeScript adds static typing to JavaScript
   - `let x: number = 5` (like `let x: Int = 5` in Swift)
   - `interface` defines object shapes (like Swift structs)

2. **React Hooks**: Replace SwiftUI's `@State`
   - `useState` for component state
   - `useEffect` for side effects (like `onAppear`)

3. **Async/Await**: Works similarly to Swift
   - `async function` and `await` keywords

4. **Classes**: Similar to Swift classes
   - Can have private/public members
   - Static methods work the same way

## Common Issues

- **Images not loading**: Make sure images are in `public/images/` with correct naming
- **Type errors**: TypeScript is strict - check the error messages for type mismatches
- **localStorage**: Data persists in browser - clear it in DevTools if needed
