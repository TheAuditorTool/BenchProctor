import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { enqueueTranscode } from "./transcode_job";
import { reconcileManifest } from "./reconcile_manifest";
import { enrichLedger } from "./enrich_ledger";
import { publishRecord } from "./publish_record";
import { collectCheckpoint } from "./collect_checkpoint";
import { compactCaption } from "./compact_caption";
import { verifyWindow } from "./verify_window";
import { formatConfig } from "./format_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/enqueueTranscode", handler: enqueueTranscode },
  { path: "/reconcileManifest", handler: reconcileManifest },
  { path: "/enrichLedger", handler: enrichLedger },
  { path: "/publishRecord", handler: publishRecord },
  { path: "/collectCheckpoint", handler: collectCheckpoint },
  { path: "/compactCaption", handler: compactCaption },
  { path: "/verifyWindow", handler: verifyWindow },
  { path: "/formatConfig", handler: formatConfig },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
