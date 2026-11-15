# StockSphere – Digital Inventory Management System

## 📌 Project Overview

StockSphere is a web-based Digital Inventory Management System developed to simplify and organize inventory-related operations.

The application uses React.js for frontend development, Node.js for backend development, and MySQL for database management.

It follows a modular architecture that separates frontend components, application pages, shared state management, and API services to make the application easier to maintain and extend.

## 🎯 Project Objectives

- Digitize inventory management operations.
- Simplify the process of managing inventory records.
- Provide an organized and user-friendly interface.
- Connect the frontend with backend services.
- Store and manage application data using MySQL.
- Maintain a modular and maintainable application architecture.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend development |
| MySQL | Relational database management |
| JavaScript | Application logic |
| CSS3 | User interface styling |
| HTML5 | Web application structure |
| npm | Package management |

## 🏗️ System Architecture

StockSphere follows a client-server architecture.

**1. Frontend – React.js**

Responsible for the user interface, application pages, reusable components, and managing frontend state.

**2. Backend – Node.js**

Handles server-side operations, business logic, and communication between the frontend and database.

**3. Database – MySQL**

Stores and manages inventory-related application data using a relational database.

### Application Workflow

User Interaction → React.js Frontend → API Requests → Node.js Backend → MySQL Database → Response to Frontend

## 📂 Project Structure

### Frontend Structure

```text
stocksphere/
│
└── stocksphere-frontend/
    │
    ├── public/
    │
    ├── src/
    │   │
    │   ├── components/
    │   │
    │   ├── context/
    │   │
    │   ├── pages/
    │   │
    │   ├── services/
    │   │
    │   ├── App.js
    │   ├── App.css
    │   ├── App.test.js
    │   ├── index.js
    │   ├── index.css
    │   ├── logo.svg
    │   ├── reportWebVitals.js
    │   └── setupTests.js
    │
    └── package.json
```

### Folder Descriptions

| Folder/File | Description |
|---|---|
| `components/` | Contains reusable UI components |
| `context/` | Manages shared application state using React Context |
| `pages/` | Contains different application pages |
| `services/` | Handles API communication and service operations |
| `App.js` | Main React application component |
| `App.css` | Application-specific styling |
| `index.js` | Entry point of the React application |
| `index.css` | Global styling |
| `package.json` | Manages frontend dependencies and scripts |

## ✨ Key Highlights

- React-based user interface.
- Modular frontend architecture.
- Shared state management using React Context.
- Separate service layer for API communication.
- Node.js backend integration.
- MySQL database connectivity.

## 🚀 Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MySQL Server
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Frontend Directory

```bash
cd stocksphere/stocksphere-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Frontend Application

```bash
npm start
```

The React development server will start at:

```text
http://localhost:3000
```

### 5. Backend and Database Setup

- Start the MySQL server.
- Configure the database connection in the backend.
- Configure the required environment variables.
- Install backend dependencies.
- Start the Node.js backend using its configured npm script.

*Refer to the backend configuration and scripts for the exact startup commands.*

## 🔮 Future Enhancements

- Improve inventory tracking and management.
- Add advanced search and filtering.
- Implement role-based access control.
- Add inventory reports and analytics.
- Improve application security.
- Enhance performance and user experience.

## 👩‍💻 Author

**Manasa K.**

Computer Science and Engineering Graduate

GitHub: [manasak191](https://github.com/manasak191)

---

*StockSphere – Simplifying Digital Inventory Management.*
