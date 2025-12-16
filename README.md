# Mobile Movies CRUD App

A React Native mobile application with full CRUD functionality for managing a movie collection. Built for Assignment 3.9.

## Features

- **View Movies**: Browse all movies in a scrollable list using FlatList
- **Create Movie**: Add new movies with title, director, and year
- **Update Movie**: Edit existing movie details
- **Delete Movie**: Remove movies from the collection
- **Navigation**: Seamless navigation between screens using React Navigation

## Tech Stack

- React Native (Expo)
- React Navigation
- FlatList for optimized list rendering
- Custom styling with StyleSheet

## API

Connects to deployed API:
- Base URL: `https://crud-api-deployment.onrender.com/api/v1/movies`
- Endpoints: GET, POST, PATCH, DELETE

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the app:
```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- `w` for web browser

## Project Structure

```
mobile-movies-crud/
├── screens/
│   ├── HomeScreen.js
│   ├── MoviesListScreen.js
│   └── MovieDetailsScreen.js
├── App.js
└── package.json
```

## Author

Christopher Clark

