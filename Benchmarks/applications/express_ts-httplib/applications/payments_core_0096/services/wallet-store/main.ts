import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { creditWallet } from "./wallet_credit";
import { resolveBatch } from "./resolve_batch";
import { renderProfile } from "./render_profile";
import { reconcilePolicy } from "./reconcile_policy";
import { archiveLedger } from "./archive_ledger";
import { verifyRecord } from "./verify_record";
import { collectThreshold } from "./collect_threshold";
import { verifySnapshot } from "./verify_snapshot";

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
const ROUTES = [
  { path: "/creditWallet", handler: route(creditWallet) },
  { path: "/resolveBatch/:id", handler: route(resolveBatch) },
  { path: "/renderProfile", handler: route(renderProfile) },
  { path: "/reconcilePolicy", handler: route(reconcilePolicy) },
  { path: "/archiveLedger", handler: route(archiveLedger) },
  { path: "/verifyRecord", handler: route(verifyRecord) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/verifySnapshot", handler: route(verifySnapshot) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
