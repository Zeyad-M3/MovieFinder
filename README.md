# 🎬 Movie Finder App

A modern, fast, and responsive movie discovery web application built with **React**, **Vite**, and **The Movie Database (TMDB) API**.

The app allows users to explore popular movies, search for any movie, view detailed information, browse similar movies, and navigate smoothly with pagination.

---

## 🚀 Live Demo

🔗 **Live Website:**  
https://tubular-fairy-0a9d3f.netlify.app/

🎥 **Demo Video:**  
https://drive.google.com/file/d/1X44ZiUjOGZciw8eqppidVsFFkrkOdLOe/view?usp=sharing

> The live demo allows you to explore the full functionality of the app without cloning the project.

---

## ✨ Features

### 🔍 Search Movies
- Search for any movie by name  
- Dedicated search results page  
- Clean UI without breaking the navbar layout  

### 🎞 Movie Details Page
- Poster, title, overview, release date, rating, and genres  
- Fully responsive layout  

### 🔁 Similar Movies
- Displays related movies based on the selected movie  
- Encourages continuous browsing  

### 📄 Pagination
- Smooth pagination for large movie lists  
- Prevents loading hundreds of pages at once  

### 🏠 Popular Movies Page
- Browse trending and popular movies from TMDB  

### ❌ 404 Page
- Custom "Not Found" page with navigation back to Home  

### ⚡ Fast Performance
- Built with Vite for ultra-fast development and builds  

---

## 🛠 Tech Stack

### Frontend
- React  
- React Router DOM  
- Vite  
- CSS (Custom Styling)  

### API
- TMDB (The Movie Database)

### Icons
- React Icons  

---
```
📂 Project Structure
src/
│
├── Api/
│   └── Tmdb.js
│
├── comp/
│   ├── Nav.jsx
│   ├── Home.jsx
│   ├── AllMov.jsx
│   ├── MovieDetails.jsx
│   ├── NotFound.jsx
│   └── Search/
│       ├── SearchResults.jsx
│       ├── SearchResultsPage.jsx
│       └── PaginationPage.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```


## 🔑 Environment Variables

Create a `.env` file in the root directory and add:

env VITE_TMDB_TOKEN=your_tmdb_api_token_here

🧠 How It Works

All API requests are handled through a centralized TMDB helper

Searching redirects the user to a dedicated results page using URL parameters

Pagination is dynamically handled based on TMDB limits

Movie details and similar movies are fetched using the movie ID

▶️ Getting Started
1️⃣ Clone the repository


2️⃣ Install dependencies

npm install


3️⃣ Run the project
npm run dev



🌍 Deployment

You can deploy this project easily using one of the following platforms:

✅ Vercel (Recommended)

Connect your GitHub repository

Add VITE_TMDB_TOKEN as an environment variable

One-click deployment

🔗 https://vercel.com

✅ Netlify

Build command: npm run build

Publish directory: dist

🔗 https://www.netlify.com

🎯 Future Improvements

⭐ Add favorites / watchlist

🎭 Filter movies by genre

🌙 Dark mode

🔐 User authentication

🎥 Movie trailers

⭐ Support

If you like this project, please consider giving it a ⭐ on GitHub — it really helps!
