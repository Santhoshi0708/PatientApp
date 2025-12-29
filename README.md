# Smart Health - React Native Splash Screen

A beautiful Smart Health splash screen application built with React Native and Expo featuring a doctor illustration and blue gradient background.

## Features

- 🎨 Modern blue gradient background (dark blue to vibrant blue)
- 👨‍⚕️ Doctor illustration with circular design
- ✨ Smooth fade-in animation on splash screen
- 📱 Works on iOS and Android
- ⚡ Built with Expo for easy development and deployment

## Project Structure

```
SmartHealth/
├── app/
│   ├── index.tsx              # Splash screen (home screen)
│   ├── _layout.tsx            # Root navigation layout
│   └── (tabs)/                # Tab-based navigation (unused)
├── src/                       # Additional source files
├── assets/
│   └── images/                # Image assets
├── components/                # Reusable components
├── app.json                   # Expo configuration
└── package.json               # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Expo CLI (optional, but recommended)

### Installation

1. Navigate to the project directory:
```bash
cd SmartHealth
```

2. Dependencies are already installed. If needed, reinstall:
```bash
npm install
```

### Running the Project

#### On Web
```bash
npm run web
```

#### On Android
```bash
npm run android
```

#### On iOS (requires macOS)
```bash
npm run ios
```

#### Using Expo Go (Universal)
```bash
npm start
```
Then scan the QR code with the Expo Go app on your phone.

## Project Features

### Splash Screen
- Beautiful gradient background (from #001F7F to #0052CC)
- Animated fade-in effect
- Doctor illustration (emoji placeholder - ready for custom image)
- "Smart Health" title text

### Customization

#### Changing the Gradient Colors
Edit the `colors` array in `app/index.tsx`:
```javascript
colors={['#001F7F', '#0052CC']}
```

#### Replacing the Doctor Illustration
The current implementation uses an emoji placeholder. To use a custom image:

1. Place your image in `assets/images/`
2. Update `app/index.tsx`:
```javascript
import { Image } from 'react-native';

<Image
  source={require('../assets/images/doctor.png')}
  style={{ width: 220, height: 220 }}
/>
```

#### Adjusting Animation Duration
Change the `duration` value in `app/index.tsx`:
```javascript
Animated.timing(fadeAnim, {
  toValue: 1,
  duration: 1500, // milliseconds
  useNativeDriver: true,
}).start();
```

## Tech Stack

- **Framework**: React Native
- **Build Tool**: Expo
- **Navigation**: Expo Router
- **UI Library**: expo-linear-gradient
- **Language**: TypeScript

## Scripts

- `npm start` - Start the development server
- `npm run android` - Build and run on Android
- `npm run ios` - Build and run on iOS
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint

## Next Steps

1. Replace the emoji placeholder with a custom doctor illustration
2. Add more screens for the health app features
3. Customize colors and typography to match your brand
4. Set up authentication for user login

## Learn More

- [Expo documentation](https://docs.expo.dev/)
- [React Native documentation](https://reactnative.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)

## License

MIT
