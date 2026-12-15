import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { transformPayload } from "./payload_transform";
import { compactBundle } from "./compact_bundle";
import { reconcileHeader } from "./reconcile_header";
import { archiveProfile } from "./archive_profile";
import { exportConfig } from "./export_config";
import { buildProfile } from "./build_profile";
import { normalizeSchedule } from "./normalize_schedule";
import { buildIndex } from "./build_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/transformPayload", handler: route(transformPayload) },
  { path: "/compactBundle", handler: route(compactBundle) },
  { path: "/reconcileHeader", handler: route(reconcileHeader) },
  { path: "/archiveProfile", handler: route(archiveProfile) },
  { path: "/exportConfig", handler: route(exportConfig) },
  { path: "/buildProfile", handler: route(buildProfile) },
  { path: "/normalizeSchedule", handler: route(normalizeSchedule) },
  { path: "/buildIndex", handler: route(buildIndex) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
