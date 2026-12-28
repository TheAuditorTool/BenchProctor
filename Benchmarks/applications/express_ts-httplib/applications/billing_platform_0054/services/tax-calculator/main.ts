import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { computeTax } from "./tax_rate";
import { archiveBatch } from "./archive_batch";
import { auditBatch } from "./audit_batch";
import { archiveConfig } from "./archive_config";
import { formatRecord } from "./format_record";
import { normalizeRoster } from "./normalize_roster";
import { collectPolicy } from "./collect_policy";
import { auditPolicy } from "./audit_policy";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/computeTax").post(route(computeTax));
app.route("/archiveBatch").post(route(archiveBatch));
app.route("/auditBatch").post(route(auditBatch));
app.route("/archiveConfig").post(route(archiveConfig));
app.route("/formatRecord").post(route(formatRecord));
app.route("/normalizeRoster").post(route(normalizeRoster));
app.route("/collectPolicy").post(route(collectPolicy));
app.route("/auditPolicy").post(route(auditPolicy));

app.listen(3000, "0.0.0.0");
