import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { publishArtifact } from "./artifact_publish";
import { auditHeader } from "./audit_header";
import { formatPolicy } from "./format_policy";
import { buildArtifact } from "./build_artifact";
import { enrichSchedule } from "./enrich_schedule";
import { enrichSnapshot } from "./enrich_snapshot";
import { compactCheckpoint } from "./compact_checkpoint";
import { buildRoster } from "./build_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/publishArtifact", handler: route(publishArtifact) },
  { path: "/auditHeader", handler: route(auditHeader) },
  { path: "/formatPolicy", handler: route(formatPolicy) },
  { path: "/buildArtifact/:id", handler: route(buildArtifact) },
  { path: "/enrichSchedule", handler: route(enrichSchedule) },
  { path: "/enrichSnapshot", handler: route(enrichSnapshot) },
  { path: "/compactCheckpoint", handler: route(compactCheckpoint) },
  { path: "/buildRoster", handler: route(buildRoster) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
