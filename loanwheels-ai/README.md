# LoanWheels – AI Powered Vehicle Loan & Service Management System

LoanWheels is an enterprise-grade vehicle lifecycle management platform. It integrates advanced AI features for loan eligibility prediction, automated service scheduling, and real-time financial tracking.

## 🚀 Experience the Live App
The application is built using a **Full-Stack Node.js (Vite + Express)** architecture to run natively in this sandbox environment. 

### Key Features
- **AI Eligibility Prediction**: Leveraging Google Gemini to analyze financial data and predict loan success.
- **Smart Chatbot**: A professional concierge built with Gemini for instant customer support.
- **Service Management**: Automated scheduling and reminders for vehicle maintenance.
- **Financial Dashboard**: Real-time tracking of loan statuses and payment schedules.
- **Security**: JWT-based authentication with encrypted password storage.

## 🛠 Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, JWT, Bcrypt. (Architected for Spring Boot parity).
- **AI**: Google Gemini API.

## 📖 Project Documentation
Detailed architectural documents, resume descriptions, and interview Q&As are available in `DOCUMENTATION.md`.

## 📦 How to Run Locally
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Configure your `GEMINI_API_KEY` in `.env`.
4. Run `npm run dev` to start the development server.

## 🏛 Architecture (Spring Boot Recommendation)
For a final-year project submission using Java/Spring Boot:
1. **Controller Layer**: Use `@RestController` with `@RequestMapping("/api/loans")`.
2. **Service Layer**: Use `@Service` for business logic and Gemini API integration.
3. **Repository Layer**: Use `JpaRepository` or `JdbcTemplate` for MySQL persistence.
4. **Security**: Configure `SecurityFilterChain` for JWT filter.

---
Developed as a high-performance system for the automotive finance industry.
