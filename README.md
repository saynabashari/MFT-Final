# 🎨 Sayna Bashari – NFT Marketplace

## 🚀 About the Project

This project is a responsive **NFT Marketplace Website** developed as a web development final project.

The website allows users to explore digital collections, discover creators, browse NFT categories, and access a registration page.

The main goal of this project is to create a modern, attractive, and user-friendly interface using HTML, CSS, JavaScript, and modern frontend tools.

## ✨ Features

- 🏠 Responsive homepage design
- 🧭 Static header and navigation menu
- 🖼️ NFT collections display
- 👨‍🎨 Creator profiles
- 🗂️ NFT categories
- ⚙️ How It Works section
- 🍄 Magic Mushroom section
- ⏳ Countdown timer
- 📱 Mobile navigation menu
- ⬆️ Back to top button
- 📩 Newsletter section
- 📝 User registration form
- ✅ Form validation
- 🔄 AJAX-based registration
- 📂 JSON-based data management

## 🛠️ Technologies Used

The following technologies and tools are used in this project:

| Technology      | Description                                        |
| --------------- | -------------------------------------------------- |
| 🌐 HTML5        | Structures the web pages                           |
| 🎨 CSS3         | Styles the website                                 |
| 💨 Tailwind CSS | Provides utility-based styling                     |
| ⚡ JavaScript   | Implements interactive features                    |
| 📡 Axios        | Retrieves data on the homepage                     |
| 🔧 jQuery       | Handles interactions on the login page             |
| 🔄 AJAX         | Sends registration data without reloading the page |
| 📄 JSON         | Stores and manages project data                    |
| ⚙️ Vite         | Provides the development server and build tool     |

## 📁 Project Structure

```text
sayna-bashari-final/
│
├── index.html
├── login.html
├── package.json
├── package-lock.json
├── vite.config.js
│
├── public/
│   └── assets/
│       └── data/
│           └── data.json
│
└── src/
    ├── css/
    │   ├── main.css
    │   └── style.css
    │
    └── js/
        ├── index.js
        └── login.js
```

## 📄 Website Pages

### 🏠 1. Homepage (index.html)

The homepage is the main page of the website. It contains different sections for displaying NFT collections, creators, categories, and marketplace information.

Axios and JavaScript are used to retrieve data from the JSON data file and dynamically display content.

**Main sections:**

- 🧭 Header and navigation menu
- 🎯 Hero section
- 🖼️ NFT collections
- 👨‍🎨 Top creators
- 🗂️ NFT categories
- ⚙️ How It Works
- 🍄 Magic Mushroom
- 📩 Newsletter
- 🔻 Footer

### 🔐 2. Login Page (login.html)

The login page contains the user registration form.

jQuery is used to handle form interactions, validate user input, and send registration requests through AJAX.

The form allows users to submit their information without reloading the page.

## 💻 JavaScript Implementation

### 📡 Homepage – Axios

The `src/js/index.js` file contains the JavaScript functionality for the homepage.

Axios is used to retrieve information from the JSON data file.

**Example:**

```javascript
axios
  .get("/assets/data/data.json")
  .then((response) => {
    console.log(response.data);
  })
  .catch((error) => {
    console.error(error);
  });
```

### 🔧 Login Page – jQuery

The `src/js/login.js` file handles the registration form using jQuery.

AJAX is used to send user information to the server.

**Example:**

```javascript
$.ajax({
  url: "/api/users",
  method: "POST",
  contentType: "application/json",
  data: JSON.stringify(userData),
  success: function (response) {
    console.log(response);
  },
  error: function (error) {
    console.error(error);
  },
});
```

## 📂 Data Management

The project uses JSON files to store and manage information.

- 📄 `data.json`: Contains information used to display different sections of the homepage.
- 👤 `users.json`: Used by the registration API to store user information.

Registration requests are handled through the API configured in the Vite development server.

## ⚙️ Installation and Setup

Follow these steps to run the project locally:

### 1️⃣ Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2️⃣ Navigate to the Project Folder

```bash
cd sayna-bashari-final
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

### 5️⃣ Open the Website

Open the local URL provided by Vite in your browser.

## 📝 Development Notes

- 🏠 The homepage and login page use separate JavaScript files.
- 📡 Axios is used on the homepage.
- 🔧 jQuery is used on the login page.
- 🧱 Static website sections are written directly in HTML.
- 🎨 Tailwind CSS is used for styling.
- ⚙️ Vite manages the development environment.

> ⚠️ **Note:** The registration API is configured for the Vite development environment. A production-ready deployment requires a separate backend service and persistent database.

## 👩‍💻 Author

**Sayna Bashari**

🎓 Web Development Final Project

---

⭐ Thank you for visiting this project!
