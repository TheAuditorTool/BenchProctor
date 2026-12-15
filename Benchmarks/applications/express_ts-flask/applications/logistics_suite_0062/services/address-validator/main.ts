import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { validateAddress } from "./address_validate";
import { resolveSchedule } from "./resolve_schedule";
import { reconcileSummary } from "./reconcile_summary";
import { resolveBatch } from "./resolve_batch";
import { resolveLedger } from "./resolve_ledger";
import { auditConfig } from "./audit_config";
import { resolveCarrier } from "./resolve_carrier";
import { mergeRoster } from "./merge_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/validateAddress", handler: route(validateAddress) },
  { path: "/resolveSchedule", handler: route(resolveSchedule) },
  { path: "/reconcileSummary", handler: route(reconcileSummary) },
  { path: "/resolveBatch", handler: route(resolveBatch) },
  { path: "/resolveLedger", handler: route(resolveLedger) },
  { path: "/auditConfig", handler: route(auditConfig) },
  { path: "/resolveCarrier", handler: route(resolveCarrier) },
  { path: "/mergeRoster", handler: route(mergeRoster) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
