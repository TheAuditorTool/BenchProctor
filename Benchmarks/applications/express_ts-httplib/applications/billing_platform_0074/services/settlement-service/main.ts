import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { runSettlement } from "./settlement_batch";
import { renderThreshold } from "./render_threshold";
import { exportRoster } from "./export_roster";
import { renderProfile } from "./render_profile";
import { verifyLedger } from "./verify_ledger";
import { reconcileRoster } from "./reconcile_roster";
import { annotatePolicy } from "./annotate_policy";
import { annotateStatement } from "./annotate_statement";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runSettlement", route(runSettlement));
app.post("/renderThreshold/:id", route(renderThreshold));
app.post("/exportRoster", route(exportRoster));
app.post("/renderProfile", route(renderProfile));
app.post("/verifyLedger", route(verifyLedger));
app.post("/reconcileRoster", route(reconcileRoster));
app.post("/annotatePolicy", route(annotatePolicy));
app.post("/annotateStatement", route(annotateStatement));

app.listen(3000, "0.0.0.0");
