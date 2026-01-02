# User Authentication App

A React Native CLI application with complete user authentication functionality including Login, Signup, and Home screens. The app uses React Context API for state management and AsyncStorage for persistent authentication.

## Features

### Core Features

1. **Authentication Context**
   - Global authentication state management using React Context API
   - Login, Signup, and Logout functionality
   - User state persistence across app restarts

2. **Login Screen**
   - Email and password input fields
   - Email format validation
   - Error handling for invalid credentials
   - Navigation to Signup screen
   - Loading states during authentication

3. **Signup Screen**
   - Name, email, and password input fields
   - Form validation (required fields, email format, password length)
   - Error messages for validation failures
   - Navigation to Login screen
   - Automatic login after successful signup

4. **Home Screen**
   - Displays logged-in user's name and email
   - Logout functionality with confirmation dialog
   - Clean, modern UI design

5. **Authentication Persistence**
   - Uses AsyncStorage to persist user session
   - User remains logged in after app restart
   - Automatic session restoration on app launch

6. **Navigation**
   - React Navigation implementation
   - Stack navigation between screens
   - Conditional navigation based on authentication state

### Bonus Features

- **Password Visibility Toggle**: Eye icon button to show/hide password text in both Login and Signup screens

## Tech Stack

- **React Native** (0.83.1)
- **React Navigation** (v7)
- **AsyncStorage** (@react-native-async-storage/async-storage)
- **TypeScript**
- **React Context API**

## Project Structure

```
UserAuthenticationApp/
├── App.tsx                 # Main app component with navigation
├── context/
│   └── AuthContext.tsx    # Authentication context and provider
├── hooks/
│   └── useAuth.ts         # Custom hook for accessing auth context
├── screens/
│   ├── LoginScreen.tsx    # Login screen component
│   ├── SignupScreen.tsx   # Signup screen component
│   └── HomeScreen.tsx     # Home screen component
├── types/
│   └── index.ts           # TypeScript type definitions
├── package.json
├── tsconfig.json
├── babel.config.js
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (>= 20)
- **React Native CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - macOS only)
- **Java Development Kit (JDK)** (for Android)
- **CocoaPods** (for iOS)

## Installation

## Installation

The project is already set up with all native Android and iOS folders. Follow these steps:

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **For iOS** (macOS only):
   ```bash
   cd ios
   pod install
   cd ..
   ```

That's it! The project is ready to run.

## Running the App

### Android

1. Start an Android emulator or connect a physical Android device
2. Run the app:
   ```bash
   npm run android
   ```

### iOS (macOS only)

1. Start an iOS simulator or connect a physical iOS device
2. Run the app:
   ```bash
   npm run ios
   ```

### Start Metro Bundler

To start the Metro bundler separately:
```bash
npm start
```

## Usage

### Creating an Account

1. Launch the app
2. You'll see the Login screen
3. Tap "Sign Up" to navigate to the Signup screen
4. Fill in your name, email, and password (minimum 6 characters)
5. Tap "Sign Up" to create your account
6. You'll be automatically logged in and redirected to the Home screen

### Logging In

1. On the Login screen, enter your email and password
2. Tap "Login"
3. If credentials are correct, you'll be redirected to the Home screen

### Logging Out

1. On the Home screen, tap the "Logout" button
2. Confirm the logout action
3. You'll be redirected back to the Login screen

### Password Visibility

- Tap the eye icon (👁️) next to the password field to toggle password visibility
- This feature is available on both Login and Signup screens

## Authentication Flow

1. **Initial State**: App checks AsyncStorage for stored authentication
2. **Not Authenticated**: User sees Login/Signup screens
3. **Authentication**: User logs in or signs up
4. **Authenticated**: User is redirected to Home screen, and session is saved to AsyncStorage
5. **Logout**: User logs out, session is cleared, and user is redirected to Login screen
6. **Persistence**: On app restart, stored session is restored automatically

## Data Storage

- User authentication state is stored using AsyncStorage
- User credentials are stored locally (in a production app, this should be handled by a backend API)
- Storage keys:
  - `@user_auth`: Current authenticated user data
  - `@users_data`: All registered users (for demo purposes)

## Validation Rules

### Login Screen
- Email must be in valid format
- Password is required
- Error message shown for invalid credentials

### Signup Screen
- Name is required
- Email must be in valid format
- Password must be at least 6 characters long
- All fields are required
- Error message shown for validation failures

## Testing the App

1. **Create a new account**: Use the Signup screen to create an account
2. **Login**: Use the credentials you just created to log in
3. **Persistence**: Close and restart the app - you should remain logged in
4. **Logout**: Log out and verify you're redirected to the Login screen
5. **Error Handling**: Try logging in with incorrect credentials to see error messages
6. **Validation**: Try submitting forms with invalid data to see validation errors

## Known Limitations

- This is a demo app using local storage for authentication
- In a production environment, authentication should be handled by a secure backend API
- Passwords are stored in plain text (for demo purposes only)
- No backend integration is implemented

## Future Enhancements

- Integration with a backend API for authentication
- Password encryption/hashing
- Password reset functionality
- Social login (Google, Facebook, etc.)
- Biometric authentication
- Remember me functionality
- Session timeout handling
- Email verification

## Troubleshooting

### Android Issues

- **Build errors**: Clean the build folder and rebuild:
  ```bash
  cd android
  ./gradlew clean
  cd ..
  npm run android
  ```

- **Metro bundler issues**: Clear cache:
  ```bash
  npm start -- --reset-cache
  ```

### iOS Issues

- **Pod installation errors**: Update CocoaPods and reinstall:
  ```bash
  sudo gem install cocoapods
  cd ios
  pod deintegrate
  pod install
  cd ..
  ```

- **Build errors**: Clean the build folder in Xcode and rebuild

## License

This project is created for educational purposes.

## Author

Created as part of a React Native authentication assignment.

## Screenshots

*Note: Add screenshots or a short video demonstrating the app's functionality here*

