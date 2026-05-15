import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock Database (In-memory for development)
  // In a real Spring Boot app, this would be MySQL via JDBC
  const users: any[] = [];
  const loans: any[] = [];
  const services: any[] = [];

  const JWT_SECRET = process.env.JWT_SECRET || "default-secret";

  // Gemini AI Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: { headers: { "User-Agent": "aistudio-build" } }
  });

  // --- API Routes ---

  // Auth: Login
  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role, name: user.name } });
  });

  // Auth: Register
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, name, role } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = { id: Date.now().toString(), email, password: hashedPassword, name, role: role || "USER" };
    users.push(newUser);
    res.status(201).json({ message: "User registered successfully" });
  });

  // AI Chatbot
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        systemInstruction: "You are LoanWheels AI assistant. Help users with vehicle loans, interest rates, and service bookings. Be professional and concise.",
        contents: message
      });
      res.json({ reply: response.text });
    } catch (error) {
      res.status(500).json({ error: "AI Error" });
    }
  });

  // AI Loan Eligibility
  app.post("/api/ai/eligibility", async (req, res) => {
    try {
      const { income, loanAmount, creditScore, vehiclePrice } = req.body;
      const prompt = `Analyze loan eligibility for: Monthly Income: $${income}, Request Amount: $${loanAmount}, Credit Score: ${creditScore}, Vehicle Price: $${vehiclePrice}. Provide a score (0-100) and brief reasoning in JSON format.`;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: prompt
      });
      res.json(JSON.parse(result.text || "{}"));
    } catch (error) {
      res.status(500).json({ error: "AI Eligibility Prediction Failed" });
    }
  });

  // Loans: Apply
  app.post("/api/loans", (req, res) => {
    const loan = { ...req.body, id: Date.now().toString(), status: "PENDING", createdAt: new Date() };
    loans.push(loan);
    res.status(201).json(loan);
  });

  // Loans: Get User Loans
  app.get("/api/loans/:userId", (req, res) => {
    res.json(loans.filter(l => l.userId === req.params.userId));
  });

  // Services: Book
  app.post("/api/services", (req, res) => {
    const booking = { ...req.body, id: Date.now().toString(), status: "SCHEDULED", createdAt: new Date() };
    services.push(booking);
    res.status(201).json(booking);
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
