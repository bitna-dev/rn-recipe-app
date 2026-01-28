# Recipe Finder App

A React Native mobile application for searching recipes using the Edamam API.

## 📱 Features

- Search recipes by ingredient
- Display recipe results in card format
- View detailed recipe page using WebView
- Loading state management

## 🛠 Tech Stack

- **React Native** - Mobile app framework
- **Expo** - React Native development platform
- **React Navigation** - Screen navigation
- **Axios** - HTTP client for API requests
- **React Native Elements** - UI component library
- **React Native WebView** - Display web pages
- **qs** - Query string parsing for API requests

## 📦 Installation

```bash
# Install dependencies
npm install
# or
yarn install
```

## 🚀 Running the App

```bash
# Start Expo development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android

# Run on physical device
# Scan QR code with Expo Go app
```

## 📁 Project Structure

```
recipe-wmdd-jan-2026/
├── .expo/                  # Expo configuration
├── .git/                   # Git repository
├── assets/                 # Images and static files
├── node_modules/           # Dependencies
├── src/                    # Source code
│   ├── components/
│   │   ├── containers/
│   │   │   ├── RecipesContainer.js    # Recipe search logic
│   │   │   └── RecipeContainer.js     # WebView display
│   │   ├── lists/
│   │   │   └── RecipeList.js          # Recipe list component
│   │   ├── forms/
│   │   │   └── Form.js                # Search form
│   │   └── shared/
│   │       ├── RecipeCard.js          # Recipe card component
│   │       └── Loading.js             # Loading indicator
│   ├── screens/
│   │   └── HomeScreen.js              # Home screen
│   ├── services/
│   │   └── api.js                     # API service functions
│   └── config/
│       └── apiConfig.js               # API configuration
├── .env                    # Environment variables (not in git)
├── .gitignore              # Git ignore file
├── App.js                  # Main app entry point
├── app.json                # Expo configuration
├── index.js                # React Native entry point
├── package.json            # Dependencies
├── README.md               # This file
└── yarn.lock               # Yarn lock file
```

## 🔑 Environment Setup

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_APP_ID=your_edamam_app_id
EXPO_PUBLIC_APP_KEY=your_edamam_app_key
EXPO_PUBLIC_BASE_URL=https://api.edamam.com/api/recipes/v2
EXPO_PUBLIC_TYPE=public
```

**Note:** Get your API credentials from [Edamam API](https://www.edamam.com/). The `.env` file is gitignored for security.

## 💡 Key Concepts Learned

### 1. API Integration

- Fetching data from external APIs using Axios
- Handling API authentication with query parameters
- Array formatting in URL parameters using `qs` library with `arrayFormat: "repeat"`

### 2. React Navigation

- Stack navigation between screens
- Passing parameters between screens using `route.params`
- Using `useNavigation` hook to avoid prop drilling

### 3. State Management

- Managing loading states with `useState`
- Handling form input with controlled components
- Updating UI based on API responses

### 4. FlatList & Performance

- Rendering large lists efficiently with `FlatList`
- Key extraction for list items with `keyExtractor`
- Optimizing re-renders

### 5. WebView

- Displaying external web content in-app
- Passing data to WebView screen via navigation params

## 📱 App Flow

1. User enters an ingredient in the search form
2. App fetches matching recipes from Edamam API
3. Recipes are displayed as cards with image, title, and source
4. User taps "View Recipe" button
5. WebView opens showing the full recipe from the original source

## 🎓 Course Information

This project was developed for **WMDD 4998 - React Native Course**, demonstrating:

- Component composition and props
- API integration with external services
- Navigation between screens
- WebView implementation
- State management with hooks
- Styling with React Native Elements

## 📝 API Reference

This app uses the [Edamam Recipe Search API](https://developer.edamam.com/edamam-recipe-api)

## 👨‍💻 Author

Bitna Lee
WMDD 4998 - React Native Course  
January 2026

## 📄 License

This project is for educational purposes.
