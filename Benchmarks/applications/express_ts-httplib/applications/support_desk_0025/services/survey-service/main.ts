import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { sendSurvey } from "./survey_send";
import { pruneMacro } from "./prune_macro";
import { reconcileProfile } from "./reconcile_profile";
import { pruneRecord } from "./prune_record";
import { auditMacro } from "./audit_macro";
import { verifyTicket } from "./verify_ticket";
import { reconcileRecord } from "./reconcile_record";
import { buildMacro } from "./build_macro";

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
  { path: "/sendSurvey", handler: route(sendSurvey) },
  { path: "/pruneMacro", handler: route(pruneMacro) },
  { path: "/reconcileProfile", handler: route(reconcileProfile) },
  { path: "/pruneRecord", handler: route(pruneRecord) },
  { path: "/auditMacro", handler: route(auditMacro) },
  { path: "/verifyTicket", handler: route(verifyTicket) },
  { path: "/reconcileRecord", handler: route(reconcileRecord) },
  { path: "/buildMacro", handler: route(buildMacro) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
