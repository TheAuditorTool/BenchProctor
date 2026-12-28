import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { convertFx } from "./fx_convert";
import { summarizeRecord } from "./summarize_record";
import { verifyManifest } from "./verify_manifest";
import { validatePolicy } from "./validate_policy";
import { auditCheckpoint } from "./audit_checkpoint";
import { enrichMandate } from "./enrich_mandate";
import { summarizeHeader } from "./summarize_header";
import { reconcileReport } from "./reconcile_report";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/convertFx", route(convertFx));
app.post("/summarizeRecord", route(summarizeRecord));
app.post("/verifyManifest", route(verifyManifest));
app.post("/validatePolicy", route(validatePolicy));
app.post("/auditCheckpoint", route(auditCheckpoint));
app.post("/enrichMandate", route(enrichMandate));
app.post("/summarizeHeader", route(summarizeHeader));
app.post("/reconcileReport", route(reconcileReport));

app.listen(3000, "0.0.0.0");
