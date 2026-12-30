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

const app = express();
app.use(cors());
app.use(express.json());

function logger(req: Request, res: Response, next: NextFunction) {
  console.log(req.method, req.url);
  next();
}
app.use(logger);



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
