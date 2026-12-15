import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { collectTrace } from "./trace_collect";
import { mergeManifest } from "./merge_manifest";
import { formatRecord } from "./format_record";
import { collectAlert } from "./collect_alert";
import { publishWindow } from "./publish_window";
import { pruneDigest } from "./prune_digest";
import { publishSummary } from "./publish_summary";
import { reconcileCheckpoint } from "./reconcile_checkpoint";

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
  { path: "/collectTrace", handler: route(collectTrace) },
  { path: "/mergeManifest", handler: route(mergeManifest) },
  { path: "/formatRecord", handler: route(formatRecord) },
  { path: "/collectAlert", handler: route(collectAlert) },
  { path: "/publishWindow", handler: route(publishWindow) },
  { path: "/pruneDigest", handler: route(pruneDigest) },
  { path: "/publishSummary", handler: route(publishSummary) },
  { path: "/reconcileCheckpoint", handler: route(reconcileCheckpoint) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
