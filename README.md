# Assignment 3 – MongoDB CRUD API

## 📌 Project Description
This project is part of Assignment 3 and serves as the foundation for the Final Project.
The goal of this assignment is to migrate a backend application from local JSON storage
to a MongoDB database and implement a fully functional CRUD API.

The project is built using **Node.js**, **Express**, and **MongoDB Atlas** with **Mongoose**.

---

## 🎯 Project Topic
**Movies**

Each movie is stored as a document in MongoDB and contains detailed information such as
name, genre, year, director, and description.

---

## 🧱 Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Postman (for testing)

---

## 📂 Project Structure
assignment-3/
│
├── index.js
├── package.json
├── .env
├── README.md
└── public/
└── index.html

---

## 🗃️ Movie Schema
Each movie includes the following fields:
- **name** (String, required)
- **genre** (String, required)
- **year** (Number, required)
- **director** (String, required)
- **description** (String, required)
- **createdAt** (Date, auto-generated)
- **updatedAt** (Date, auto-generated)

---

## 🔌 API Endpoints

### Create a Movie
**POST** `/movies`

### Get All Movies
**GET** `/movies`

### Get Movie by ID
**GET** `/movies/:id`

### Update Movie
**PUT** `/movies/:id`

### Delete Movie
**DELETE** `/movies/:id`

All endpoints were tested using Postman.

---

## 🌐 Simple Interface
A basic HTML and JavaScript interface is implemented to interact with the API.
The interface allows users to:
- View the list of movies
- Add a new movie using a form

The interface is available at:
http://localhost:3000

---

## ▶️ How to Run the Project

1. Install dependencies:
npm install

2. Create a `.env` file and add:
MONGO_URI=your_mongodb_connection_string

3. Start the server:
npm start

---

## 🧪 Testing
All CRUD operations were manually tested using Postman to ensure correct interaction
with the MongoDB database.

---

## 🎓 Conclusion
This assignment demonstrates the migration from file-based storage to a MongoDB database,
the implementation of a RESTful CRUD API, and the creation of a simple front-end interface.
The project serves as a strong foundation for the Final Project.
