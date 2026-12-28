import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { triggerRollback } from "./rollback_trigger";
import { collectBatch } from "./collect_batch";
import { collectThreshold } from "./collect_threshold";
import { loadCanary } from "./load_canary";
import { compactApproval } from "./compact_approval";
import { verifyThreshold } from "./verify_threshold";
import { verifySnapshot } from "./verify_snapshot";
import { auditSchedule } from "./audit_schedule";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/triggerRollback", handler: route(triggerRollback) },
  { path: "/collectBatch", handler: route(collectBatch) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/loadCanary/:id", handler: route(loadCanary) },
  { path: "/compactApproval", handler: route(compactApproval) },
  { path: "/verifyThreshold", handler: route(verifyThreshold) },
  { path: "/verifySnapshot", handler: route(verifySnapshot) },
  { path: "/auditSchedule", handler: route(auditSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
