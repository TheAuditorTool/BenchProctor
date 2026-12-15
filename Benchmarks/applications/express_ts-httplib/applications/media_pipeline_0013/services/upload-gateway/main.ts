import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { uploadAsset } from "./asset_upload";
import { loadBundle } from "./load_bundle";
import { formatSummary } from "./format_summary";
import { formatCaption } from "./format_caption";
import { exportDigest } from "./export_digest";
import { collectWindow } from "./collect_window";
import { pruneBundle } from "./prune_bundle";
import { reconcileHeader } from "./reconcile_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/uploadAsset", handler: uploadAsset },
  { path: "/loadBundle", handler: loadBundle },
  { path: "/formatSummary", handler: formatSummary },
  { path: "/formatCaption", handler: formatCaption },
  { path: "/exportDigest", handler: exportDigest },
  { path: "/collectWindow", handler: collectWindow },
  { path: "/pruneBundle", handler: pruneBundle },
  { path: "/reconcileHeader", handler: reconcileHeader },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
