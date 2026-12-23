import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { updateCart } from "./cart_update";
import { archivePolicy } from "./archive_policy";
import { summarizeBundle } from "./summarize_bundle";
import { resolveCart } from "./resolve_cart";
import { validateOrder } from "./validate_order";
import { auditThreshold } from "./audit_threshold";
import { validateSnapshot } from "./validate_snapshot";
import { reconcileLedger } from "./reconcile_ledger";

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
  { path: "/updateCart", handler: route(updateCart) },
  { path: "/archivePolicy", handler: route(archivePolicy) },
  { path: "/summarizeBundle", handler: route(summarizeBundle) },
  { path: "/resolveCart", handler: route(resolveCart) },
  { path: "/validateOrder/:id", handler: route(validateOrder) },
  { path: "/auditThreshold", handler: route(auditThreshold) },
  { path: "/validateSnapshot", handler: route(validateSnapshot) },
  { path: "/reconcileLedger", handler: route(reconcileLedger) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
