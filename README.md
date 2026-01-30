# Sharan R - Portfolio Mobile App

A modern, cross-platform portfolio application built with React Native and Expo. Works seamlessly on iOS, Android, and Web.

## 🚀 Features

- **Cross-Platform**: iOS, Android, and Web support
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive**: Adapts beautifully to mobile, tablet, and desktop
- **Animated**: Smooth scroll animations and transitions
- **Native Performance**: Optimized for mobile devices
- **Web Compatible**: Full functionality on web browsers

## 📱 Screenshots

*Add screenshots here after running the app*

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **React Native Web** - Web support
- **Animated API** - Smooth animations
- **StyleSheet** - Native styling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI** (will be installed globally or via npx)
- For iOS: **Xcode** (macOS only)
- For Android: **Android Studio** with Android SDK

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd portfolio-app
npm install
```

or

```bash
yarn install
```

### 2. Start the Development Server

```bash
npm start
```

or

```bash
yarn start
```

This will start the Expo development server and open the Expo DevTools in your browser.

### 3. Run on Different Platforms

#### Web
```bash
npm run web
# or
yarn web
```

#### iOS Simulator (macOS only)
```bash
npm run ios
# or
yarn ios
```

#### Android Emulator
```bash
npm run android
# or
yarn android
```

#### Physical Device
1. Install **Expo Go** app on your iOS or Android device
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Scan the QR code shown in the terminal or Expo DevTools
3. The app will load on your device

## 📁 Project Structure

```
portfolio-app/
├── App.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── babel.config.js       # Babel configuration
├── src/
│   ├── components/       # React Native components
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Experience.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Education.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── styles/           # Theme and styling
│   │   └── theme.js
│   └── utils/            # Utility functions
│       └── animations.js
└── assets/               # Images, fonts, etc.
```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize your portfolio:

- **Hero Section**: `src/components/Hero.js`
- **About Section**: `src/components/About.js`
- **Experience**: `src/components/Experience.js`
- **Skills**: `src/components/Skills.js`
- **Projects**: `src/components/Projects.js`
- **Education**: `src/components/Education.js`
- **Contact**: `src/components/Contact.js`

### Change Colors and Theme

Edit `src/styles/theme.js` to customize:
- Colors
- Typography
- Spacing
- Shadows
- Border radius

## 📦 Building for Production

### Web Build

```bash
expo build:web
```

The built files will be in the `web-build` directory.

### iOS Build

```bash
expo build:ios
```

Follow the prompts to build for App Store or TestFlight.

### Android Build

```bash
expo build:android
```

Follow the prompts to build APK or AAB for Google Play.

## 🚢 Deployment

### Web Deployment

1. Build the web version:
   ```bash
   expo build:web
   ```

2. Deploy the `web-build` folder to:
   - **Netlify**: Drag and drop the folder
   - **Vercel**: Import the project
   - **GitHub Pages**: Push to gh-pages branch
   - **Any static hosting**: Upload the folder

### Mobile App Deployment

#### iOS (App Store)
1. Build with EAS Build or Expo Build
2. Submit to App Store Connect
3. Follow Apple's review process

#### Android (Google Play)
1. Build APK or AAB
2. Upload to Google Play Console
3. Follow Google's review process

## 🐛 Troubleshooting

### Common Issues

**Metro bundler cache issues:**
```bash
expo start -c
```

**Node modules issues:**
```bash
rm -rf node_modules
npm install
```

**iOS build issues:**
```bash
cd ios
pod install
cd ..
```

**Android build issues:**
- Ensure Android SDK is properly installed
- Check that ANDROID_HOME is set correctly

## 📝 Notes

- The app uses React Native components (View, Text, ScrollView, etc.) - no HTML/CSS
- All styles use StyleSheet API
- Animations use React Native Animated API
- Web support via React Native Web
- Responsive design using Dimensions API

## 🤝 Contributing

This is a personal portfolio project. Feel free to fork and customize for your own use!

## 📄 License

Free to use for personal and commercial projects.

## 👤 Author

**Sharan R**
- Email: sharanreddy26372@gmail.com
- GitHub: [@SharanreddyR](https://github.com/SharanreddyR)
- LinkedIn: [Sharan R](https://www.linkedin.com/in/sharan-r)

---

**Built with ❤️ using React Native and Expo**
