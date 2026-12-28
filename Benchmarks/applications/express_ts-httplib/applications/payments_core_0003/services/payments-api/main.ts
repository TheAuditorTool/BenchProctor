import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { authorizePayment } from "./payment_authorize";
import { compactDispute } from "./compact_dispute";
import { publishReceipt } from "./publish_receipt";
import { exportReceipt } from "./export_receipt";
import { rotateIndex } from "./rotate_index";
import { reconcileRoster } from "./reconcile_roster";
import { verifyConfig } from "./verify_config";
import { archiveThreshold } from "./archive_threshold";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/authorizePayment", handler: route(authorizePayment) },
  { path: "/compactDispute", handler: route(compactDispute) },
  { path: "/publishReceipt", handler: route(publishReceipt) },
  { path: "/exportReceipt", handler: route(exportReceipt) },
  { path: "/rotateIndex", handler: route(rotateIndex) },
  { path: "/reconcileRoster", handler: route(reconcileRoster) },
  { path: "/verifyConfig", handler: route(verifyConfig) },
  { path: "/archiveThreshold", handler: route(archiveThreshold) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
