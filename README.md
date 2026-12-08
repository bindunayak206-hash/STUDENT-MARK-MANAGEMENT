# Student Mark Management System

A full-stack web application built with Spring Boot, Spring Data JPA, H2 Database, and a modern Bootstrap 5 dashboard frontend.

---

## Features

- **Dashboard Overview**: Summary cards displaying total students, total subjects, average score, and top scorer with grade distributions.
- **Manage Records**: Responsive table with live search by name, subject filter, threshold filter, and top scorers filter.
- **Add & Edit Records**: Intuitive forms with client-side and server-side validation, live grade preview, and modal dialogues.
- **Result Categorization**:
  - **Distinction**: 75–100
  - **First Class**: 60–74
  - **Pass**: 35–59
  - **Fail**: 0–34
- **Reports & Analytics**:
  - Filter students above minimum score thresholds.
  - Subject-wise performance metrics and listings.
  - Leaderboard for Top N scorers with podium awards.
- **H2 In-Memory Database**: Embedded database pre-seeded with 5 sample students. Includes web console for real-time inspection.

---

## Technology Stack

- **Backend**: Java 17/21, Spring Boot 3.5.6, Spring Web, Spring Data JPA, Hibernate, Jakarta Validation
- **Database**: H2 In-Memory Database
- **Frontend**: HTML5, CSS3, Bootstrap 5.3, Bootstrap Icons, JavaScript (Fetch API)
- **Build Tool**: Apache Maven

---

## Project Structure

```
student mark management/
├── pom.xml
├── README.md
└── src/
    └── main/
        ├── java/
        │   └── com/student/marks/
        │       ├── MarkManagementApplication.java
        │       ├── controller/
        │       │   └── MarkController.java
        │       ├── dto/
        │       │   └── StudentMarkDTO.java
        │       ├── entity/
        │       │   └── StudentMark.java
        │       ├── exception/
        │       │   ├── GlobalExceptionHandler.java
        │       │   └── ResourceNotFoundException.java
        │       ├── repository/
        │       │   └── MarkRepository.java
        │       └── service/
        │           └── MarkService.java
        └── resources/
            ├── application.properties
            └── static/
                ├── css/
                │   └── style.css
                ├── js/
                │   └── app.js
                └── index.html
```

---

## REST API Specification

Base URL: `/api/v1/marks`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/marks` | Get all student records (supports `?search=name`) |
| `GET` | `/api/v1/marks/{id}` | Get student record by ID |
| `POST` | `/api/v1/marks` | Add a new student mark record |
| `PUT` | `/api/v1/marks/{id}` | Update an existing student record |
| `DELETE` | `/api/v1/marks/{id}` | Delete a student mark record |
| `GET` | `/api/v1/marks/reports/threshold?minMarks={value}` | Get students scoring above minimum mark |
| `GET` | `/api/v1/marks/reports/subject?subject={name}` | Get students by subject name |
| `GET` | `/api/v1/marks/reports/top?limit={n}` | Get top N student scorers |
| `GET` | `/api/v1/marks/stats` | Get cohort analytics and summary counts |
| `GET` | `/api/v1/marks/subjects` | Get list of distinct subject names |

---

## How to Run

### Prerequisites
- JDK 17 or JDK 21 installed and configured in `PATH`.
- Apache Maven (or use an IDE like IntelliJ IDEA / Eclipse / VS Code).

### Step 1: Build the Application
```bash
mvn clean package
```

### Step 2: Run the Spring Boot Application
```bash
mvn spring-boot:run
```
Alternatively:
```bash
java -jar target/student-mark-management-1.0.0.jar
```

### Step 3: Access the Application
- **Dashboard UI**: Open [http://localhost:8080](http://localhost:8080) in your web browser.
- **H2 Database Console**: Open [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
  - JDBC URL: `jdbc:h2:mem:studentdb`
  - User Name: `sa`
  - Password: *(leave blank)*

---

## Sample Initial Data

The system automatically initializes 5 default sample records on startup:
1. **Aravind** – Java – 88 marks – 2026-11-10 (Distinction)
2. **Bhavana** – Python – 91 marks – 2026-11-11 (Distinction)
3. **Rahul** – Database – 76 marks – 2026-11-12 (Distinction)
4. **Sneha** – Java – 65 marks – 2026-11-13 (First Class)
5. **Priya** – Python – 42 marks – 2026-11-14 (Pass)



DEPLOYMENT LINK : https://student-mark-management-production-e743b66b.up.railway.app


Output : <img width="1464" height="824" alt="Screenshot 2026-12-08 at 9 27 10 AM" src="https://github.com/user-attachments/assets/29d9cd6a-9818-46cc-bae3-930dd82acdf1" />

