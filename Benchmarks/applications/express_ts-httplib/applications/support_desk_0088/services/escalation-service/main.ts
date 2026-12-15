import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { raiseEscalation } from "./escalation_raise";
import { exportLedger } from "./export_ledger";
import { enrichSchedule } from "./enrich_schedule";
import { summarizeEscalation } from "./summarize_escalation";
import { summarizeRoster } from "./summarize_roster";
import { reconcileEscalation } from "./reconcile_escalation";
import { exportIndex } from "./export_index";
import { pruneRecord } from "./prune_record";

const app = express();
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
  { path: "/raiseEscalation", handler: route(raiseEscalation) },
  { path: "/exportLedger", handler: route(exportLedger) },
  { path: "/enrichSchedule", handler: route(enrichSchedule) },
  { path: "/summarizeEscalation", handler: route(summarizeEscalation) },
  { path: "/summarizeRoster", handler: route(summarizeRoster) },
  { path: "/reconcileEscalation", handler: route(reconcileEscalation) },
  { path: "/exportIndex", handler: route(exportIndex) },
  { path: "/pruneRecord/:id", handler: route(pruneRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
