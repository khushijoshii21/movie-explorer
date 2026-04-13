# 🎬 Movie Explorer

A responsive single-page web application that allows users to browse and search for movies using the TMDB (The Movie Database) API. Built as part of a Frontend Developer Intern assignment.

## 🔗 Live Demo
https://khushijoshii21.github.io/movie-explorer/

## 🔗 GitHub Repository
https://github.com/khushijoshii21/movie-explorer

---

## 🛠️ Tech Stack
- **React 18** — Component-based UI library
- **Vite** — Fast build tool and dev server
- **Tailwind CSS** — Utility-first CSS framework for styling
- **TMDB API** — Public movie database API for fetching movie data
- **Git & GitHub Pages** — Version control and deployment

---

## ⚙️ Setup Instructions

1. Clone the repository:
```bash
   git clone https://github.com/khushijoshii21/movie-explorer.git
   cd movie-explorer
```

2. Install dependencies:
```bash
   npm install
```

3. Create a `.env` file in the root directory and add your TMDB token:
VITE_TMDB_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYjk0MWU5NDEwMDllNzZkNmVhZTE2NzU3MjI5OTAwYSIsIm5iZiI6MTc3NjA5NjA0NC44MDYwMDAyLCJzdWIiOiI2OWRkMTMyY2I2NzBkYjA4YWM5Yjg2MzUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.IH0LdHMmSYrpR2mA1CRl2zTDdt30PCw3y7I4rI1jJhI


4. Start the development server:
```bash
   npm run dev
```

5. Open `http://localhost:5173` in your browser.

---

## 🌐 API Used
**The Movie Database (TMDB)** — https://www.themoviedb.org

- Endpoint for popular movies: `/movie/popular`
- Endpoint for search: `/search/movie?query=`
- Free developer API key required (sign up at themoviedb.org)

---

## 🏗️ Component Structure
src/
├── components/
│   ├── SearchBar.jsx       # Controlled search input
│   ├── MovieCard.jsx       # Individual movie card with image, title, rating
│   ├── MovieGrid.jsx       # Responsive grid of MovieCard components
│   ├── LoadingSpinner.jsx  # Shown while API data is being fetched
│   └── ErrorMessage.jsx    # Shown when API call fails
├── hooks/
│   └── useMovies.js        # Custom hook for API calls and state management
├── App.jsx                 # Root component
├── main.jsx                # Entry point
└── index.css               # Tailwind CSS imports
---

## 🔑 Key Architectural Decisions

- **Custom Hook (`useMovies`)** — All API fetching logic is isolated in a custom hook, keeping components clean and focused on UI only.
- **Debouncing** — Search input is debounced by 400ms to avoid making an API call on every keystroke.
- **Component Separation** — Each UI element is its own component for reusability and maintainability.
- **State Management** — Managed locally using React's `useState` and `useEffect` hooks. No external state library needed for this scale.
- **Responsive Design** — Tailwind's grid system adjusts columns based on screen size (1 col on mobile, 2 on tablet, 4 on desktop).

---

## ✨ Features
- Browse popular movies on load
- Search movies by title in real time
- Loading spinner during API fetch
- Error message on API failure
- Fully responsive on mobile, tablet, and desktop
- Clean component-based architecture