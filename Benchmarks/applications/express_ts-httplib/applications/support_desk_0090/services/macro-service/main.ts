import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { applyMacro } from "./macro_apply";
import { reconcileReceipt } from "./reconcile_receipt";
import { rotateSnapshot } from "./rotate_snapshot";
import { validatePolicy } from "./validate_policy";
import { validateEscalation } from "./validate_escalation";
import { auditThreshold } from "./audit_threshold";
import { renderReport } from "./render_report";
import { annotateBundle } from "./annotate_bundle";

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
app.route("/applyMacro").post(route(applyMacro));
app.route("/reconcileReceipt").post(route(reconcileReceipt));
app.route("/rotateSnapshot").post(route(rotateSnapshot));
app.route("/validatePolicy").post(route(validatePolicy));
app.route("/validateEscalation").post(route(validateEscalation));
app.route("/auditThreshold").post(route(auditThreshold));
app.route("/renderReport").post(route(renderReport));
app.route("/annotateBundle/:id").post(route(annotateBundle));

app.listen(3000, "0.0.0.0");
