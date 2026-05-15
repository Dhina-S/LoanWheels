# LoanWheels – AI Powered Vehicle Loan and Service Management System

## 1. Software Architecture
LoanWheels follows a **Modern Enterprise Layered Architecture**:

- **Presentation Layer (Frontend)**: React.js, Tailwind CSS, Framer Motion for a responsive and intuitive UI.
- **Service Layer (Backend)**: Java Spring Boot / Node.js Express. Implements business logic, AI integrations, and JWT-based authentication.
- **Data Access Layer**: JDBC / ORM for relational persistence (MySQL).
- **AI Engine**: Google Gemini for smart loan eligibility prediction and interactive customer support.
- **Cross-Cutting Concerns**: Spring Security / Node.js Middleware, Exception Handling, DTOs, and Logging.

## 2. Database Schema
### Users Table
- `id`: UUID (Primary Key)
- `username`: String
- `email`: String (Unique)
- `password`: String (Encrypted)
- `role`: Enum (ADMIN, USER)

### Loans Table
- `id`: UUID
- `userId`: UUID (Foreign Key)
- `vehicleType`: String
- `amount`: Double
- `status`: Enum (PENDING, APPROVED, REJECTED)
- `ai_score`: Float (Eligibility score)

### Service Bookings Table
- `id`: UUID
- `userId`: UUID
- `vehicleModel`: String
- `bookingDate`: DateTime
- `status`: Enum (SCHEDULED, COMPLETED, CANCELLED)

## 3. Interview Questions and Answers

**Q1: Why did you choose a layered architecture?**
*A: Layered architecture ensures Separation of Concerns (SoC). It makes the codebase maintainable, testable, and scalable. For example, if we need to change our database from MySQL to PostgreSQL, we only need to modify the Repository layer without touching business logic.*

**Q2: How does the AI Loan Eligibility prediction work?**
*A: We utilize Google Gemini's reasoning capabilities. We pass anonymized user credit data, income, and vehicle value to the model. The model analyzes risk factors and provides an eligibility score and a detailed reasoning report for the user.*

**Q3: How is security handled for the REST APIs?**
*A: We use JWT (JSON Web Tokens). Upon successful login, the server issues a signed token. The client includes this token in the 'Authorization: Bearer' header for subsequent requests. We verify this token on every request using a middleware/security filter.*

## 5. Java Spring Boot Setup (Local Development)
To run the industry-level backend locally on your machine:
1.  **Environment**: Install Java 17+ and MySQL.
2.  **Database**: Create a database named `loanwheels_db`.
3.  **Configuration**: Update `backend-java/src/main/resources/application.properties` with your MySQL credentials.
4.  **Run**: Navigate to `backend-java/` and run `./mvnw spring-boot:run`.

## 6. Dockerization
The project includes support for Docker. To containerize the entire stack:
```bash
# Build the Java JAR
cd backend-java && ./mvnw clean package

# Build and start containers
docker-compose up --build
```
