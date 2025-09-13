# 🎬 Movie Review Platform

A full-stack web application where users can browse movies, read and write reviews, and rate films.  
Built with **React (frontend)** and **Node.js + Express (backend)**, with support for **SQL/MongoDB** databases.

---

## 🚀 Features

### Frontend (React)
- Responsive UI with:
  - **Home Page**: Featured & trending movies
  - **Movie Listing Page**: Search & filter (genre, year, rating, etc.)
  - **Movie Details Page**: Trailers, cast, reviews, and ratings
  - **User Profile**: Review history & watchlist
  - **Review Submission**: Star ratings and text reviews
  - **Watchlist Functionality**
- State management with **Redux / Context API**
- Navigation with **React Router**
- Error handling & loading states
- (Optional) Integration with **TMDB API** for posters & details

### Backend (Node.js, Express, SQL/MongoDB)
- RESTful API endpoints for:
  - Movies (list, details, add - admin only)
  - Reviews (list, add)
  - Users (profile, update, watchlist management)
- User authentication (registration/login)
- Data validation & error handling
- Stores & calculates average ratings
- Secure password hashing

### Database Schema
- **Movies**: title, genre, release year, director, cast, synopsis, poster URL, average rating  
- **Users**: username, email, password (hashed), profile picture, join date  
- **Reviews**: user ID, movie ID, rating (1–5 stars), review text, timestamp  
- **Watchlist**: user ID, movie ID, date added  

---

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/movie-review-platform.git
cd movie-review-platform
