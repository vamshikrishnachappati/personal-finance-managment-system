# Personal Finance Management System (PFMS)

## Project Overview

The Personal Finance Management System (PFMS) is a full-stack web application developed to help users manage their personal finances in an organized and efficient way.

Users can manage their accounts, record income and expenses, track bills, set savings goals, and monitor their financial activities through a centralized dashboard.

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Python, FastAPI |
| Database | MySQL |
| ORM | SQLAlchemy |
| Authentication | JWT Authentication |
| API Communication | Axios |
| Charts | Recharts |
| Tools | VS Code, MySQL Workbench, GitHub |

## Key Features

- **User Registration and Login:** Secure user authentication using JWT.
- **Dashboard:** View total balance, income, expenses, and financial summaries.
- **Account Management:** Create and manage financial accounts.
- **Transaction Management:** Add and track income and expense transactions.
- **Bills Management:** Record bills and monitor payment status and due dates.
- **Expense Tracking:** Analyse expenses based on categories.
- **Savings Goals:** Create savings targets and monitor progress.
- **Data Visualization:** View financial information through charts and graphs.
- **User Data Security:** Users can access their own financial records.

## System Architecture

```text
          USER
           |
           v
     REACT FRONTEND
           |
           v
      AXIOS API
           |
           v
     FASTAPI BACKEND
           |
           v
      SQLALCHEMY
           |
           v
       MYSQL DB
```

## Project Structure

```text
Personal-Finance-Management-System/
|
|-- frontend/
|   |-- src/
|   |-- public/
|   |-- package.json
|   |-- index.html
|
|-- backend/
|   |-- routers/
|   |-- main.py
|   |-- database.py
|   |-- models.py
|   |-- schemas.py
|   |-- security.py
|   |-- dependencies.py
|   |-- requirements.txt
|
|-- .gitignore
|-- README.md
```

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and configure the required database credentials and JWT secret key.

Start the backend server:

```bash
uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Database Configuration

Create the MySQL database:

```sql
CREATE DATABASE personal_finance_db;
```

Configure the database connection details in the backend `.env` file according to your local MySQL setup.

## Security

- JWT-based user authentication.
- Password hashing.
- Protected backend API endpoints.
- User-specific financial data access.
- Sensitive configuration stored in environment variables.

## Future Enhancements

- Bank account integration.
- Automated bill notifications.
- Financial report generation.
- Budget planning and recommendations.
- Mobile application support.

## Conclusion

The Personal Finance Management System provides a centralized solution for managing personal financial activities. By combining React, FastAPI, and MySQL, the application offers an organized platform for tracking transactions, managing bills, monitoring expenses, and achieving savings goals.
