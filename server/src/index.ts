// TODO (kolejność pracy):
//  1. POST /api/auth/register  – zod walidacja, bcryptjs.hash, zapis User w bazie
//  2. POST /api/auth/login     – sprawdź hasło, zwróć token JWT (jsonwebtoken.sign)
//  3. middleware requireAuth + requireRole("ADMIN")  – odczyt tokena z nagłówka Authorization
//  4. GET/POST /api/cars       – tylko auta zalogowanego użytkownika
//  5. GET /api/services        – publiczny; POST/PUT/DELETE tylko ADMIN
//  6. GET /api/slots?date=...  – wolne godziny
//  7. POST /api/appointments   – w transakcji sprawdź, czy termin jest wolny
//  8. PATCH /api/appointments/:id/status – MECHANIC / ADMIN

import "dotenv/config";
import cors from "cors";
import express, {Request, Response, NextFunction} from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "./db.js";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Brak JWT_SECRET w pliku .env");
}

const app = express();
app.use(cors());
app.use(express.json());

function logger(req: Request, res: Response, next: NextFunction) {
  console.log(req.method, req.url);
  next();
}
app.use(logger);
type AuthRequest = Request & { user?: {userId: number; role:string}};
const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization; // "Bearer eyJ..." или undefined

  if(!header || !header?.startsWith("Bearer ") ){
    return res.status(401).json({error: "Brak tokenu"})
  }
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: number; role: string };
    req.user = { userId: payload.userId, role: payload.role };
    next();
  } catch {
    return res.status(401).json({ error: "Nieprawidłowy token" });
  }
};
app.get("/api/me", requireAuth, async(req: AuthRequest, res) =>{
  const user = await prisma.user.findUnique({ where: { id: req.user!.userId } })
  if(!user){
    return res.status(401).json({error : "Nie ma takiego użytkownika"})
  }
  return res.json({id: user.id, name: user.name, email: user.email, role: user.role})
});

const requireRole = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if(!req.user || !roles.includes(req.user.role)){
      return res.status(403).json({error: "Brak uprawnień"})
    }
    next()
  };
};

app.get("/api/admin/ping", requireAuth, requireRole("ADMIN"), (req, res) => {
  res.json({ message: "Cześć, adminie" });
});
const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});
app.post("/api/auth/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Nieprawidłowe dane" });
  }
  const { name, email, password } = parsed.data;

  if(await prisma.user.findUnique({where :{ email}})){
    return res.status(409).json({error: "Email jest już zajęty"})
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({data: {name, email, passwordHash}})
  return res.status(201).json({id: user.id, name: user.name, email: user.email, role: user.role})
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

app.post("/api/auth/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Nieprawidłowe dane" });
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json({ error: "Nieprawidłowy email lub hasło" });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ error: "Nieprawidłowy email lub hasło" });
  }
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
  res.json({token, user:{id :user.id, name: user.name,email: user.email,role: user.role}})

});
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});
app.get("/api/notes", async(req, res) =>{
  const notes = await prisma.note.findMany();
  res.json(notes);
});
app.post("/api/notes", async(req, res) =>{
  const text = req.body.text
  if(typeof text !== "string" || text.trim() === ""){
     return res.status(400).json({ error: "Pole text musi być niepustym" });

  }
   
  const note = await prisma.note.create({ data: { text } });
  res.status(201).json(note);
});
app.delete("/api/notes/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.note.delete({ where: { id: id } })
    res.sendStatus(204);
  } catch {
    res.status(404).json({ error: "Nie ma takiej notatki" });
  }
});
app.get("/api/ping", (_req, res) => {
  res.json({ "message": "pong" });
});
app.get("/api/hello/:name", (req, res) => {
  res.json({ message: `Czesc, ${req.params.name}` });
});
app.get("/api/echo", (req, res) => {
  const text = req.query.text;

  if (typeof text !== "string" || text.trim() === ""){
    return res.status(400).json({error: "Brak parametru text"} )
  }
  res.json({ text });
});
app.post("/api/echo", (req, res) => {
  const text = req.body.text;

  if (typeof text !== "string" || text.trim() === ""){
    return res.status(400).json({error: "Brak parametru text"} )
   
  }
  res.status(201).json({ text });
});

// Раздача собранного клиента (React) с того же порта
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, "../../client/dist");
app.use(express.static(clientDist));
// Все остальные адреса (не /api) отдают index.html, чтобы работали ссылки React Router, например /garaz
app.get(/^(?!\/api).*/, (_req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

const port = Number(process.env.PORT ?? 27107);
app.listen(port, () => console.log(`Serwer działa na http://localhost:${port}`));
