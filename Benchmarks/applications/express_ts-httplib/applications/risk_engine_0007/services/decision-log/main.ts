import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { recordDecision } from "./decision_record";
import { annotateCase } from "./annotate_case";
import { verifyBatch } from "./verify_batch";
import { renderSchedule } from "./render_schedule";
import { normalizeDecision } from "./normalize_decision";
import { enrichThreshold } from "./enrich_threshold";
import { publishBatch } from "./publish_batch";
import { pruneRecord } from "./prune_record";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordDecision", recordDecision);
app.post("/annotateCase", annotateCase);
app.post("/verifyBatch", verifyBatch);
app.post("/renderSchedule", renderSchedule);
app.post("/normalizeDecision", normalizeDecision);
app.post("/enrichThreshold", enrichThreshold);
app.post("/publishBatch", publishBatch);
app.post("/pruneRecord", pruneRecord);

app.listen(3000, "0.0.0.0");
