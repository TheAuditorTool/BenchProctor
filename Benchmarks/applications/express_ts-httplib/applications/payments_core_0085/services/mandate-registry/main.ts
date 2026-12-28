import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { registerMandate } from "./mandate_register";
import { summarizeSchedule } from "./summarize_schedule";
import { annotateThreshold } from "./annotate_threshold";
import { enrichConfig } from "./enrich_config";
import { renderMandate } from "./render_mandate";
import { formatThreshold } from "./format_threshold";
import { resolveBatch } from "./resolve_batch";
import { normalizeProfile } from "./normalize_profile";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/registerMandate", handler: registerMandate },
  { path: "/summarizeSchedule", handler: summarizeSchedule },
  { path: "/annotateThreshold", handler: annotateThreshold },
  { path: "/enrichConfig", handler: enrichConfig },
  { path: "/renderMandate", handler: renderMandate },
  { path: "/formatThreshold", handler: formatThreshold },
  { path: "/resolveBatch", handler: resolveBatch },
  { path: "/normalizeProfile", handler: normalizeProfile },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
