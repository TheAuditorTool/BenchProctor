import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { promoteCanary } from "./canary_promote";
import { renderConfig } from "./render_config";
import { annotateReceipt } from "./annotate_receipt";
import { summarizeCanary } from "./summarize_canary";
import { reconcileLedger } from "./reconcile_ledger";
import { renderSchedule } from "./render_schedule";
import { reconcilePolicy } from "./reconcile_policy";
import { archiveBundle } from "./archive_bundle";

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
  { path: "/promoteCanary", handler: route(promoteCanary) },
  { path: "/renderConfig", handler: route(renderConfig) },
  { path: "/annotateReceipt", handler: route(annotateReceipt) },
  { path: "/summarizeCanary", handler: route(summarizeCanary) },
  { path: "/reconcileLedger", handler: route(reconcileLedger) },
  { path: "/renderSchedule", handler: route(renderSchedule) },
  { path: "/reconcilePolicy", handler: route(reconcilePolicy) },
  { path: "/archiveBundle/:id", handler: route(archiveBundle) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
