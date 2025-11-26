# User Profile Management - React Native Frontend

A complete React Native (Expo) frontend application for user profile management with authentication, built using TypeScript and modern mobile development practices.

## 🚀 Features

- **Authentication System**
  - User signup with email and password
  - Secure login with JWT token storage
  - Automatic token attachment to API requests
  - Session persistence with AsyncStorage

- **Profile Management**
  - View user profile with name, email, and bio
  - Edit profile information
  - Pull-to-refresh functionality
  - Logout functionality

- **Profile Strength Meter** ⭐
  - Real-time profile completeness scoring (0-100)
  - Color-coded progress bar (Red/Yellow/Green)
  - Dynamic updates as user types
  - Smart hints for profile improvement

- **Modern UI/UX**
  - Clean and responsive design
  - Smooth screen transitions
  - Loading states and error handling
  - Form validation with helpful error messages

## 📋 Tech Stack

- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: React Navigation (Stack Navigator)
- **HTTP Client**: Axios with interceptors
- **Storage**: AsyncStorage for JWT tokens
- **Animations**: React Native Reanimated

## 📁 Folder Structure

```
frontend/
├── api/
│   └── axios.ts              # Axios instance with JWT interceptor
├── components/
│   ├── Button.tsx            # Reusable button component
│   ├── Card.tsx              # Card container component
│   ├── Input.tsx             # Input field with validation
│   └── ProfileStrengthMeter.tsx  # Real-time profile score
├── navigation/
│   └── index.tsx             # Navigation setup and routes
├── screens/
│   ├── Login.tsx             # Login screen
│   ├── Signup.tsx            # Signup screen
│   ├── Profile.tsx           # User profile display
│   └── EditProfile.tsx       # Profile editing with strength meter
├── types/
│   └── api.ts                # TypeScript interfaces
├── sample/                   # Placeholder for screenshots
├── App.tsx                   # Main app entry point
├── app.json                  # Expo configuration
├── babel.config.js           # Babel configuration
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, will be installed automatically)

### Steps

1. **Clone the repository** (if applicable)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API URL**
   
   Open `api/axios.ts` and update the `BASE_URL` to point to your backend server:
   ```typescript
   const BASE_URL = 'http://localhost:3000'; // Change this to your backend URL
   ```

   **Important**: 
   - For iOS Simulator: Use `http://localhost:3000`
   - For Android Emulator: Use `http://10.0.2.2:3000`
   - For Physical Device: Use your computer's IP address (e.g., `http://192.168.1.100:3000`)

## 🚀 Running the App

### Start Development Server

```bash
npm start
```

This will open the Expo Developer Tools in your browser.

### Run on Web

```bash
npm run web
```

The app will open in your default browser at `http://localhost:19006`

### Run on Android

```bash
npm run android
```

**Requirements**: Android Studio with Android SDK, or a physical Android device with Expo Go app installed.

### Run on iOS

```bash
npm run ios
```

**Requirements**: macOS with Xcode installed, or a physical iOS device with Expo Go app installed.

### Using Expo Go (Easiest Method)

1. Install **Expo Go** app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Run `npm start` and scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 🔧 Configuration

### Environment Variables

For production, you can create environment-specific configurations:

1. Create `.env` file in the root:
   ```
   API_URL=https://your-production-api.com
   ```

2. Update `api/axios.ts` to use environment variables

### Backend API Endpoints

The app expects the following API endpoints:

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login (returns JWT token)
- `GET /profile/me` - Get current user profile (requires JWT)
- `PUT /profile/me` - Update user profile (requires JWT)

## 📱 Screens Overview

### 1. Login Screen
- Email and password fields
- Form validation
- Navigates to Profile on success

### 2. Signup Screen
- Name, email, and password fields
- Form validation
- Navigates to Login after successful signup

### 3. Profile Screen
- Displays user avatar (initial letter)
- Shows name, email, and bio
- Pull-to-refresh functionality
- Edit and Logout buttons

### 4. Edit Profile Screen
- **Profile Strength Meter** with live updates
- Editable name and bio fields
- Email field (read-only)
- Save and Cancel buttons

## 🎨 Profile Strength Meter

The Profile Strength Meter calculates a score based on:

- **Name** (30 points): 10 points per 3 characters (max 30)
- **Bio** (40 points): 10 points per 20 characters (max 40)
- **Email** (30 points): Always present for logged-in users

**Color Coding**:
- 🔴 Red (0-49): Weak profile
- 🟡 Yellow (50-79): Good profile
- 🟢 Green (80-100): Strong profile

## 🧪 Testing

### Manual Testing Checklist

- [ ] Signup with new account
- [ ] Login with credentials
- [ ] View profile information
- [ ] Edit profile name and bio
- [ ] Verify Profile Strength Meter updates in real-time
- [ ] Test form validation (empty fields, invalid email)
- [ ] Test error handling (wrong credentials, network errors)
- [ ] Test logout functionality
- [ ] Test token persistence (close and reopen app)

### TypeScript Type Checking

```bash
npx tsc --noEmit
```

## 🐛 Troubleshooting

### Common Issues

**1. "Cannot connect to backend"**
- Verify backend server is running
- Check `BASE_URL` in `api/axios.ts`
- For Android emulator, use `10.0.2.2` instead of `localhost`

**2. "Module not found" errors**
- Run `npm install` again
- Clear cache: `npx expo start --clear`

**3. TypeScript errors**
- Run `npx tsc --noEmit` to see all errors
- Ensure all dependencies are installed

**4. Styling not working**
- Verify `babel.config.js` includes `nativewind/babel`
- Restart development server

## 📦 Building for Production

### Web Build

```bash
npx expo export:web
```

### Android APK

```bash
npx eas build --platform android
```

### iOS IPA

```bash
npx eas build --platform ios
```

**Note**: Building native apps requires an Expo account. Sign up at [expo.dev](https://expo.dev)

## 🔐 Security Notes

- JWT tokens are stored securely in AsyncStorage
- Passwords are never stored on the device
- All API calls use HTTPS in production (configure in `BASE_URL`)
- Tokens are automatically removed on logout or 401 errors

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues or questions:
- Check the [Expo Documentation](https://docs.expo.dev)
- Review [React Navigation Docs](https://reactnavigation.org)
- Check [NativeWind Documentation](https://www.nativewind.dev)

---

**Built with ❤️ using Expo and React Native**
