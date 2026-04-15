# PetCare Vaccination Tracking System

This is a full-stack web application designed for tracking pet vaccinations. It includes a React frontend using Vite and an authenticated Spring Boot backend using MySQL for persistent data storage.

## Project Structure

- **frontend/**: React/Vite application that talks to the backend REST API. Features complete UI for user authentication (Login/Register), Pet Dashboard, and viewing/managing Pet Vaccination histories.
- **backend/**: Java Spring Boot application exposing secure REST API endpoints. Configured with Spring Security over JWT, MySQL via Spring Data JPA, and RESTful controllers.

## Prerequisites
- **Node.js**: V18+ Recommended for Running the React Vite App
- **Java**: JDK 17 for building the Spring Boot application
- **MySQL DataBase**: Running instance of MySQL (usually on port 3306) with root credentials `root` / `root` (you can configure these under `backend/src/main/resources/application.properties`).

## 1. Running the Database (MySQL)
Ensure your MySQL server is running and accessible on port `3306`. The application relies on a database called `petcare_db`, which the backend is instructed to automatically create via the connection string parameter `createDatabaseIfNotExist=true`.

## 2. Running the Spring Boot Backend
1. Locate the `backend` directory.
2. If you are using an IDE such as IntelliJ Ultimate or Eclipse, you can import this as a Maven project and launch the `PetcareApplication.java` main class.
3. The server will start on port `8080`.

## 3. Running the React Frontend
Open a new terminal window into the `frontend` folder and run the dev server:

```bash
cd frontend
npm install
npm run dev
```

Visit the displayed local server (e.g. `http://localhost:5173`) in your browser to interact with your PetCare app!

## Features included
- **Authentication**: JWT token verification and User Accounts.
- **Pet Management**: Create, Read, Delete multiple pets tied to your user.
- **Vaccinations**: Maintain vaccination history specific to each pet with next due date indicators.

## Postman API Collection
For class-project demonstration, a Postman Collection JSON has been generated at `PetCare-Vaccination-Postman-Collection.json`. You can easily import this into Postman.
- **Step 1:** Import the json file on Postman workspace.
- **Step 2:** Request `/api/auth/login` to obtain the user's `token`. 
- **Step 3:** Assign the token into a `{{jwt_token}}` environment or collection variable. All subsequent endpoints require this Bearer token in the `Authorization` header.
