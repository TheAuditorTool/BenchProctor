import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { recordConsent } from "./consent_record";
import { summarizeDigest } from "./summarize_digest";
import { resolveConsent } from "./resolve_consent";
import { validateLedger } from "./validate_ledger";
import { auditRoster } from "./audit_roster";
import { formatConfig } from "./format_config";
import { buildDigest } from "./build_digest";
import { annotateReceipt } from "./annotate_receipt";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/recordConsent", handler: recordConsent },
  { path: "/summarizeDigest", handler: summarizeDigest },
  { path: "/resolveConsent", handler: resolveConsent },
  { path: "/validateLedger", handler: validateLedger },
  { path: "/auditRoster", handler: auditRoster },
  { path: "/formatConfig", handler: formatConfig },
  { path: "/buildDigest", handler: buildDigest },
  { path: "/annotateReceipt", handler: annotateReceipt },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
