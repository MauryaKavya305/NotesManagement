# 📝 Notes Management API

A simple RESTful Notes Management API built using **Node.js**, **Express.js**, and **MongoDB**. This project demonstrates CRUD (Create, Read, Update, Delete) operations and follows the MVC (Model-View-Controller) architecture.

This project was built as a backend practice project to understand Express routing, controllers, Mongoose models, and MongoDB CRUD operations.

---

## 🚀 Features

- ✅ Create a new note
- ✅ Get all notes
- ✅ Get a single note by ID
- ✅ Update an existing note
- ✅ Delete a note
- ✅ Input validation
- ✅ Error handling
- ✅ RESTful APIs

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman (API Testing)

---

## 📁 Project Structure

```
NotesManagement/src/
│
├── controllers/
│   └── note.controllers.js
    |__ user.controllers.js
│
├── models/
│   └── note.models.js
    |__ user.models.js
│
├── routes/
│   └── note.routes.js
    |__ user.routes.js
│
├── db/
│   └── db.js
│
├── app.js
├── package.json
└── README.md
```

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/note/create-note` | Create a new note |
| GET | `/api/note/all-notes` | Get all notes |
| GET | `/api/note/get-note/:noteId` | Get a single note |
| PATCH | `/api/note/edit-note/:noteId` | Update a note |
| DELETE | `/api/note/:noteId` | Delete a note |

---

## 📥 Request Examples

### Create Note

**POST** `/api/note/create-note`

```json
{
    "title": "Shopping",
    "content": "Buy milk and bread"
}
```

---

### Update Note

**PATCH** `/api/note/edit-note/:noteId`

```json
{
    "content": "Buy milk, bread and eggs"
}
```

---

### Get Single Note

**GET**

```
/api/note/:noteId
```

---

### Delete Note

**DELETE**

```
/api/note/:noteId
```

---

## 🗄️ Note Schema

```javascript
{
    title: {
        type: String,
        required: true
    },
    content: String
}
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/MauryaKavya305/NotesManagement.git
```

### 2. Move into the project directory

```bash
cd NotesManagement
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

---

### 5. Start the server

```bash
npm start
```

or

```bash
nodemon app.js
```

---

## 📮 Testing

The APIs were tested using **Postman**.

### Tested Scenarios

- Create note
- Create note without title
- Get all notes
- Get single note
- Update only title
- Update only content
- Update both title and content
- Delete note
- Invalid note ID
- Note not found

---

## 📚 Concepts Learned

- Express Routing
- Express Controllers
- Mongoose Models
- MongoDB CRUD Operations
- Route Parameters
- Request Body Handling
- HTTP Status Codes
- Error Handling using try-catch
- MVC Architecture
- REST API Design

---

## 🚀 Future Improvements

- User Authentication (JWT)
- User-specific Notes
- Search Notes
- Pagination
- Sorting
- Tags
- Pin Notes
- Soft Delete
- Input Validation using express-validator/Joi
- API Documentation using Swagger

---

## 👨‍💻 Author

**Kavya Maurya**

GitHub: https://github.com/MauryaKavya305

---

## ⭐ If you found this project helpful, consider giving it a star!
