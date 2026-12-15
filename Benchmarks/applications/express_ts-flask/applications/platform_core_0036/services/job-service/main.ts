import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { scheduleJob } from "./job_schedule";
import { validateBatch } from "./validate_batch";
import { exportManifest } from "./export_manifest";
import { auditSnapshot } from "./audit_snapshot";
import { renderHeader } from "./render_header";
import { enrichTenant } from "./enrich_tenant";
import { fetchCheckpoint } from "./fetch_checkpoint";
import { publishProfile } from "./publish_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/scheduleJob", handler: route(scheduleJob) },
  { path: "/validateBatch", handler: route(validateBatch) },
  { path: "/exportManifest", handler: route(exportManifest) },
  { path: "/auditSnapshot", handler: route(auditSnapshot) },
  { path: "/renderHeader", handler: route(renderHeader) },
  { path: "/enrichTenant", handler: route(enrichTenant) },
  { path: "/fetchCheckpoint", handler: route(fetchCheckpoint) },
  { path: "/publishProfile/:id", handler: route(publishProfile) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
