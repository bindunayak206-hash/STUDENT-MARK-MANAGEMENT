
Output1 : <img width="1464" height="824" alt="Screenshot 2026-12-08 at 9 27 10 AM" src="https://github.com/user-attachments/assets/29d9cd6a-9818-46cc-bae3-930dd82acdf1" />



Output2 : <img width="1240" height="790" alt="Screenshot 2026-12-07 at 2 45 09 PM" src="https://github.com/user-attachments/assets/19f89c1b-90de-4649-9110-fc31023b3a72" />



Output3 : <img width="1468" height="835" alt="Screenshot 2026-12-08 at 9 27 24 AM" src="https://github.com/user-attachments/assets/f8316fd8-abeb-474e-b79d-8a647113d363" />


Output4 : <img width="1465" height="872" alt="Screenshot 2026-12-08 at 9 27 39 AM" src="https://github.com/user-attachments/assets/bee0940e-5cdc-4e98-bd39-af49e44055da" />



Output5:<img width="1461" height="828" alt="Screenshot 2026-12-08 at 9 28 05 AM" src="https://github.com/user-attachments/assets/fb93c2bd-fc94-4a08-91f2-c98e1d6451f9" />




Output6 : <img width="1469" height="831" alt="Screenshot 2026-12-08 at 9 28 17 AM" src="https://github.com/user-attachments/assets/007ba477-4f5b-44d2-8886-a5086f5128dc" />



Output7 : <img width="1467" height="852" alt="Screenshot 2026-12-08 at 9 28 59 AM" src="https://github.com/user-attachments/assets/06eeb17d-cdde-4a79-8d75-8b10f916d153" />



Output8 : <img width="1465" height="825" alt="Screenshot 2026-12-08 at 9 34 16 AM" src="https://github.com/user-attachments/assets/78bce5d6-3179-4882-a979-ee302b6882b4" />



Output9 : <img width="1470" height="821" alt="Screenshot 2026-12-08 at 9 36 15 AM" src="https://github.com/user-attachments/assets/8c595287-8109-42ec-b10f-19b14525ccdb" />



Output10 : <img width="1470" height="874" alt="Screenshot 2026-12-08 at 9 39 09 AM" src="https://github.com/user-attachments/assets/ccd09d81-2004-4b3f-ba1a-104c3ce0e620" />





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


Output1 : <img width="1464" height="824" alt="Screenshot 2026-12-08 at 9 27 10 AM" src="https://github.com/user-attachments/assets/29d9cd6a-9818-46cc-bae3-930dd82acdf1" />




