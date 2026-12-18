# PeopleDesk - Employee Management System

## Project Overview

PeopleDesk is a full-stack Employee Management System developed to simplify employee record management. The application provides a user-friendly interface for managing employee information and performing basic CRUD operations.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Vite

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- Maven

### Database
- MySQL

## Features

- User registration
- User login
- Employee dashboard
- Add employee
- View employee records
- Edit employee details
- Delete employee records
- Search employees
- Database integration

## How to Run the Project

### Database Setup

Create a MySQL database using the following command:

```sql
CREATE DATABASE IF NOT EXISTS web58project;
```

### Backend Setup

Open the employee_management_app folder in a terminal.

Set the MySQL password as an environment variable in PowerShell:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: http://localhost:8181

### Frontend Setup

Open the employee-management-frontend folder in another terminal.

Install dependencies:

```powershell
npm.cmd install
```

Start the frontend:

```powershell
npm.cmd run dev
```

Frontend URL: http://localhost:5173

## Conclusion

This project demonstrates the integration of a React frontend, Spring Boot backend and MySQL database to develop a full-stack employee management application.