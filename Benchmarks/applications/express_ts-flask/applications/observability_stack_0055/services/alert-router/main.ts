import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { routeAlert } from "./alert_route";
import { renderDigest } from "./render_digest";
import { publishRoster } from "./publish_roster";
import { auditConfig } from "./audit_config";
import { enrichSample } from "./enrich_sample";
import { publishMetric } from "./publish_metric";
import { mergeRoster } from "./merge_roster";
import { archiveDigest } from "./archive_digest";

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
  { path: "/routeAlert", handler: route(routeAlert) },
  { path: "/renderDigest", handler: route(renderDigest) },
  { path: "/publishRoster", handler: route(publishRoster) },
  { path: "/auditConfig", handler: route(auditConfig) },
  { path: "/enrichSample", handler: route(enrichSample) },
  { path: "/publishMetric", handler: route(publishMetric) },
  { path: "/mergeRoster", handler: route(mergeRoster) },
  { path: "/archiveDigest", handler: route(archiveDigest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
