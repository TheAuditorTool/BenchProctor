import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/collectTrace", handler: collectTrace },
  { path: "/mergeManifest", handler: mergeManifest },
  { path: "/formatRecord", handler: formatRecord },
  { path: "/collectAlert", handler: collectAlert },
  { path: "/publishWindow", handler: publishWindow },
  { path: "/pruneDigest", handler: pruneDigest },
  { path: "/publishSummary", handler: publishSummary },
  { path: "/reconcileCheckpoint", handler: reconcileCheckpoint },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
