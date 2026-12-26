import express from "express";
import pg from "pg";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { PGlite } from "@electric-sql/pglite";
const dev = process.argv.includes("--dev");
const db = process.env.DATABASE_URL
  ? new pg.Pool({ connectionString: process.env.DATABASE_URL })
  : new PGlite(dev ? "./.data" : "memory://");
if (!dev && !process.env.DATABASE_URL) throw Error("DATABASE_URL required");
await db.query(readFileSync("init.sql", "utf8"));
const app = express(),
  server = createServer(app);
app.use("/api/contact", (req, res, next) => {
  if (process.env.SITE_ORIGIN)
    res.set("Access-Control-Allow-Origin", process.env.SITE_ORIGIN);
  res.set("Access-Control-Allow-Headers", "Content-Type");
  next();
});
app.post("/api/contact", express.json({ limit: "24kb" }), async (req, res) => {
  const [name, email, message] = ["name", "email", "message"].map((k) =>
    typeof req.body?.[k] === "string" ? req.body[k].trim() : "",
  );
  if (
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    !message ||
    message.length > 3000
  )
    return res.sendStatus(400);
  try {
    await db.query(
      "insert into messages(name,email,message) values($1,$2,$3)",
      [name, email, message],
    );
    res.sendStatus(201);
  } catch {
    res.sendStatus(503);
  }
});
if (dev) {
  const vite = await import("vite");
  app.use(
    (
      await vite.createServer({
        server: {
          fs: {
            deny: ["**/.data/**", "**/.env*", "**/.git/**", "**/*.{crt,pem}"],
          },
          middlewareMode: true,
          hmr: { server },
        },
      })
    ).middlewares,
  );
} else app.use(express.static("dist"));
server.listen(5173, "0.0.0.0");
