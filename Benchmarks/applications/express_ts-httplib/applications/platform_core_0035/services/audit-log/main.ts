import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { appendAudit } from "./audit_append";
import { pruneProfile } from "./prune_profile";
import { loadManifest } from "./load_manifest";
import { publishTenant } from "./publish_tenant";
import { loadPolicy } from "./load_policy";
import { buildWindow } from "./build_window";
import { fetchPolicy } from "./fetch_policy";
import { mergeQuota } from "./merge_quota";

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
  { path: "/appendAudit", handler: route(appendAudit) },
  { path: "/pruneProfile", handler: route(pruneProfile) },
  { path: "/loadManifest", handler: route(loadManifest) },
  { path: "/publishTenant", handler: route(publishTenant) },
  { path: "/loadPolicy", handler: route(loadPolicy) },
  { path: "/buildWindow", handler: route(buildWindow) },
  { path: "/fetchPolicy", handler: route(fetchPolicy) },
  { path: "/mergeQuota", handler: route(mergeQuota) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
