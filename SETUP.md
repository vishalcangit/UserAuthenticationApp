# Quick Setup Guide

The project is already initialized with all native Android and iOS folders. Follow these simple steps:

## Prerequisites

Make sure you have:
- Node.js (>= 20)
- Android Studio (for Android) or Xcode (for iOS on macOS)
- Java Development Kit (JDK) for Android
- CocoaPods for iOS (macOS only): `sudo gem install cocoapods`

## Setup Steps

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Install iOS Dependencies (macOS only)

```bash
cd ios
pod install
cd ..
```

### Step 3: Run the App

**Android**:
```bash
npm run android
```

**iOS** (macOS only):
```bash
npm run ios
```

## Troubleshooting

- **Build errors**: Try cleaning the build:
  - Android: `cd android && ./gradlew clean && cd ..`
  - iOS: Clean build folder in Xcode (Product → Clean Build Folder)
  
- **Metro bundler issues**: Clear cache:
  ```bash
  npm start -- --reset-cache
  ```
  
- **iOS pod issues**: 
  ```bash
  cd ios
  pod deintegrate
  pod install
  cd ..
  ```

- **Make sure Android emulator is running** (for Android) or **iOS Simulator is available** (for iOS)

