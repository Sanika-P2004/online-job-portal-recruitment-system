\# Online Job Portal and Recruitment Management System



\## Project Description



The Online Job Portal and Recruitment Management System is a Java Full Stack web application developed to simplify the job search and recruitment process.



The system allows job seekers to register, login, view available jobs, and apply for jobs. Recruiters can register, post jobs, update jobs, delete jobs, and manage job applications.



\## Features



\### Job Seeker



\- User registration

\- User login

\- View available jobs

\- Apply for jobs

\- View applications

\- Check application status



\### Recruiter



\- Recruiter registration

\- Recruiter login

\- Post jobs

\- View jobs

\- Edit jobs

\- Delete jobs

\- View job applications

\- Accept or reject applications



\### Admin



\- View registered users

\- View jobs

\- View applications

\- Admin dashboard



\## Technologies Used



\### Frontend



\- HTML

\- CSS

\- JavaScript



\### Backend



\- Java

\- Spring Boot

\- Spring Data JPA

\- Hibernate

\- REST API



\### Database



\- MySQL



\### Tools



\- Eclipse

\- MySQL Workbench

\- Postman

\- Git

\- GitHub



\## Project Structure



```text

OnlineJobPortal

│

├── backend

│   └── jobportal

│

├── frontend

│   ├── css

│   ├── js

│   ├── pages

│   └── index.html

│

├── database

│   └── jobportal.sql

│

├── .gitignore

└── README.md

```



\## Backend API Endpoints



\### User APIs



```text

POST   /api/users/register

POST   /api/users/login

GET    /api/users

```



\### Job APIs



```text

POST   /api/jobs

GET    /api/jobs

PUT    /api/jobs/{id}

DELETE /api/jobs/{id}

```



\### Application APIs



```text

POST   /api/applications

GET    /api/applications

PUT    /api/applications/{id}

```



\## How to Run the Project



\### 1. Database



Create a MySQL database named:



```text

jobportal

```



The database SQL file is available in:



```text

database/jobportal.sql

```



\### 2. Backend



Open the backend project in Eclipse.



Run:



```text

JobportalApplication.java

```



The backend runs on:



```text

http://localhost:8080

```



\### 3. Frontend



Open:



```text

frontend/index.html

```



in a web browser.



\## Database Configuration



```text

Database: jobportal

Host: localhost

Port: 3306

Username: root

```



\## Project Workflow



```text

User Registration

&#x20;      ↓

User Login

&#x20;      ↓

View Jobs

&#x20;      ↓

Apply for Job

&#x20;      ↓

Recruiter Views Application

&#x20;      ↓

Accept / Reject Application

```



\## Future Enhancements



\- Secure password encryption

\- Role-based authentication

\- Resume upload

\- Advanced job search and filters

\- Email notifications

\- Recruiter company profiles

\- Application history and analytics



\## Author



Sanika Pawar



\## Project Type



Java Full Stack Course / Internship Completion Project

