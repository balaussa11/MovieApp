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

---

## 📸 Postman Testing Screenshots

### Create Movie (POST /movies)
![POST Movie]
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 152325" src="https://github.com/user-attachments/assets/62f0558d-4d56-4c2e-a309-ab8da59958f3" />


### Get All Movies (GET /movies)
![GET Movies]
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 152646" src="https://github.com/user-attachments/assets/b7ce73da-080a-4a46-a48a-d4a6be0851c8" />


### Get Movie by ID (GET /movies/:id)
![GET Movie by ID]
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 152857" src="https://github.com/user-attachments/assets/2616753f-5565-4c71-81c3-70d870f9f857" />


### Update Movie (PUT /movies/:id)
![PUT Movie]
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 153010" src="https://github.com/user-attachments/assets/a8b5d81e-a054-47ff-9cf4-6e2930c334d4" />


### Delete Movie (DELETE /movies/:id)
![DELETE Movie]
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 153044" src="https://github.com/user-attachments/assets/a6b1bcea-c857-4760-b2c0-f5838867c34a" />
### Errors
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 154311" src="https://github.com/user-attachments/assets/43092b71-6646-4db3-9814-f43f67cbfc2b" />
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 154557" src="https://github.com/user-attachments/assets/a40db386-408d-4cdb-ae29-5a829020d764" />

### MongoDB
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 154823" src="https://github.com/user-attachments/assets/940b141e-d1c9-4994-ad06-b27d0a8989bb" />
<img width="1920" height="1020" alt="Снимок экрана 2026-01-17 154843" src="https://github.com/user-attachments/assets/7ff7a31c-48db-4b64-8525-8f34a6c9156e" />


## 🎓 Conclusion
This assignment demonstrates the migration from file-based storage to a MongoDB database,
the implementation of a RESTful CRUD API, and the creation of a simple front-end interface.
The project serves as a strong foundation for the Final Project.
