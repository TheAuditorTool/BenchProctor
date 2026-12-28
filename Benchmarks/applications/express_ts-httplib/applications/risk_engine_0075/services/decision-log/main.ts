import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { recordDecision } from "./decision_record";
import { auditCase } from "./audit_case";
import { compactCheckpoint } from "./compact_checkpoint";
import { resolveDecision } from "./resolve_decision";
import { renderConfig } from "./render_config";
import { exportBatch } from "./export_batch";
import { auditWindow } from "./audit_window";
import { formatSnapshot } from "./format_snapshot";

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
app.post("/recordDecision", route(recordDecision));
app.post("/auditCase", route(auditCase));
app.post("/compactCheckpoint", route(compactCheckpoint));
app.post("/resolveDecision", route(resolveDecision));
app.post("/renderConfig", route(renderConfig));
app.post("/exportBatch", route(exportBatch));
app.post("/auditWindow", route(auditWindow));
app.post("/formatSnapshot", route(formatSnapshot));

app.listen(3000, "0.0.0.0");
