# 🎬 Netflix Clone

### A Movie Streaming Platform Built with the MERN Stack

A full-stack Netflix-inspired web application where users can create an account, log in securely, browse movies, and explore movie collections. Movie data is fetched dynamically using the TMDB API.

---

## ✨ Features

- 🔐 **User Authentication** – Secure user registration and login.
- 👤 **User Management** – Personalized user experience.
- 🎥 **Movie Browsing** – Explore a collection of movies.
- 🔥 **Movie Categories** – Now Playing, Popular, Top Rated, and Upcoming.
- 🖼️ **Dynamic Movie Posters** – Movie images fetched from TMDB API.
- 🎞️ **Video Background** – YouTube trailer integration.
- ⚡ **State Management** – Redux Toolkit for managing application state.
- 📱 **Responsive Interface** – Clean and user-friendly UI.

---

## 🛠️ Tech Stack

| Frontend | Backend | Database & API |
|---|---|---|
| React.js | Node.js | MongoDB |
| Redux Toolkit | Express.js | TMDB API |
| Tailwind CSS | JWT | Mongoose |
| React Router DOM | Bcrypt.js | Axios |

---

## 📂 Project Structure

```text
NETFLIX/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── redux/
│       └── utils/
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/shiwangi0322/NETFLIX.git
```

### 2. Navigate to the Project

```bash
cd NETFLIX
```

### 3. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your required configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 4. Setup the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run at:

`http://localhost:3000`

---

## 🔑 API Integration

This project uses the **TMDB (The Movie Database) API** to fetch movie information, including:

- Now Playing Movies
- Popular Movies
- Top Rated Movies
- Upcoming Movies

Get your API credentials from [The Movie Database](https://www.themoviedb.org/).

Configure your TMDB Read Access Token in the frontend environment configuration as required by the project.

---

## 🔮 Future Improvements

- Movie search functionality
- Movie details page
- Watchlist functionality
- Improved video playback experience
- User profile customization

---

## 👩‍💻 Author

**Shiwangi Pandey**

Computer Engineering Student | Full Stack Web Development Enthusiast

[GitHub](https://github.com/shiwangi0322)

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

*Built with ❤️ using the MERN Stack.*