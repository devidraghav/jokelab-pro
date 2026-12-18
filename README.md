# 🎭 JokeLab Pro

### Serious Design. Ridiculous Jokes.

A modern, responsive, and interactive full-stack Joke Generator built using HTML, CSS, JavaScript, Node.js, and Express.js.

JokeLab Pro delivers a fun and engaging experience with a premium dark-themed interface, categorized jokes, dynamic content, and seamless frontend-backend communication.

---

## 🚀 Features

- 🎨 Modern and premium dark-themed UI
- 📱 Fully responsive design
- 😂 15 handpicked jokes
- 🗂️ Multiple joke categories
- 🎲 Random joke generation
- 👀 Interactive punchline reveal
- 📋 Copy jokes to clipboard
- 🔗 Share jokes with friends
- ⚡ Dynamic content using Fetch API
- 🔄 Immediate joke repetition prevention
- 🛡️ API error handling
- 🌐 REST API integration

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (ES6+)
- DOM Manipulation
- Fetch API

### Backend
- Node.js
- Express.js
- REST API
- JSON

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

---

## 📂 Project Structure

```text
jokelab-pro/
│
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run JokeLab Pro locally.

### 1. Clone the Repository

```bash
git clone https://github.com/devidraghav/jokelab-pro.git
```

### 2. Navigate to Project Directory

```bash
cd jokelab-pro
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

### 5. Open the Application

Open your browser and visit:

http://localhost:3000

Your JokeLab Pro application is ready!

---

## 🔗 API Documentation

JokeLab Pro uses a REST API built with Express.js.

### Get Random Joke

**Endpoint**

```http
GET /api/jokes/random
```

### Filter Jokes by Category

```http
GET /api/jokes/random?category=Coding
```

Available categories:

- All
- Coding
- Everyday
- School

### Example API Response

```json
{
  "id": 2,
  "category": "Coding",
  "setup": "Why did the developer bring a ladder to work?",
  "punchline": "To reach the next level of abstraction."
}
```

### API Workflow

1. User clicks the "Surprise Me" button.
2. Frontend sends an HTTP request using Fetch API.
3. Express.js receives the request.
4. Backend selects a random joke.
5. Server returns the joke as JSON.
6. Frontend dynamically displays the joke.

---

## 🎯 Project Objectives

The main objectives of JokeLab Pro are:

- Practice full-stack web development.
- Understand frontend-backend integration.
- Learn REST API development.
- Improve JavaScript programming skills.
- Build responsive user interfaces.
- Implement asynchronous JavaScript.
- Gain practical experience with Node.js and Express.js.

---

## 💡 JavaScript Concepts Used

This project demonstrates:

- ES6+ JavaScript
- Arrow Functions
- Async/Await
- Fetch API
- Promises
- DOM Manipulation
- Event Listeners
- Array Methods
- JSON Handling
- Error Handling

---

## 📱 Responsive Design

JokeLab Pro is designed for different screen sizes, including:

- Desktop
- Laptop
- Tablet
- Smartphone

The interface includes responsive layouts, modern cards, interactive buttons, and clear typography.

---

## 🔮 Future Improvements

Planned enhancements include:

- User authentication
- MongoDB database integration
- Favorite jokes functionality
- Hindi and English joke support
- User-submitted jokes
- Like and dislike functionality
- Admin dashboard
- Advanced animations
- Automated testing
- Cloud deployment

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your improvements.
5. Open a pull request.

---

## 👨‍💻 Developer

**Devid Raghav**

Full-Stack Developer | Computer Science Student

Passionate about creating modern, interactive, and user-friendly web applications.

GitHub: https://github.com/devidraghav

---

## ⭐ Support

If you find this project interesting or useful, consider giving the repository a star!

Your support motivates further improvements and new projects.

---

### Made with ❤️ and JavaScript

**JokeLab Pro: Because every developer deserves a good laugh!**