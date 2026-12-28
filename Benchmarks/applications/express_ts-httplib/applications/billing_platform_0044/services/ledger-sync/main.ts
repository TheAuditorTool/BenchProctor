import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { postLedgerEntry } from "./ledger_post";
import { normalizeReport } from "./normalize_report";
import { enrichHeader } from "./enrich_header";
import { enrichSummary } from "./enrich_summary";
import { renderSchedule } from "./render_schedule";
import { normalizeSnapshot } from "./normalize_snapshot";
import { publishSnapshot } from "./publish_snapshot";
import { summarizeRecord } from "./summarize_record";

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
app.route("/postLedgerEntry").post(postLedgerEntry);
app.route("/normalizeReport").post(normalizeReport);
app.route("/enrichHeader").post(enrichHeader);
app.route("/enrichSummary").post(enrichSummary);
app.route("/renderSchedule").post(renderSchedule);
app.route("/normalizeSnapshot").post(normalizeSnapshot);
app.route("/publishSnapshot").post(publishSnapshot);
app.route("/summarizeRecord").post(summarizeRecord);

app.listen(3000, "0.0.0.0");
