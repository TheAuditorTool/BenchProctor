import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { transformPayload } from "./payload_transform";
import { rotateWebhook } from "./rotate_webhook";
import { auditReport } from "./audit_report";
import { summarizeWindow } from "./summarize_window";
import { compactLedger } from "./compact_ledger";
import { collectLedger } from "./collect_ledger";
import { verifyManifest } from "./verify_manifest";
import { enrichLedger } from "./enrich_ledger";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/transformPayload", handler: route(transformPayload) },
  { path: "/rotateWebhook", handler: route(rotateWebhook) },
  { path: "/auditReport", handler: route(auditReport) },
  { path: "/summarizeWindow", handler: route(summarizeWindow) },
  { path: "/compactLedger", handler: route(compactLedger) },
  { path: "/collectLedger", handler: route(collectLedger) },
  { path: "/verifyManifest", handler: route(verifyManifest) },
  { path: "/enrichLedger", handler: route(enrichLedger) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
