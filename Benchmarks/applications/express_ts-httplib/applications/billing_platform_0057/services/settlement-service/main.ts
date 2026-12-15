import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { runSettlement } from "./settlement_batch";
import { formatWindow } from "./format_window";
import { pruneWindow } from "./prune_window";
import { fetchBundle } from "./fetch_bundle";
import { exportCharge } from "./export_charge";
import { archiveDigest } from "./archive_digest";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { pruneManifest } from "./prune_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runSettlement", handler: route(runSettlement) },
  { path: "/formatWindow", handler: route(formatWindow) },
  { path: "/pruneWindow", handler: route(pruneWindow) },
  { path: "/fetchBundle", handler: route(fetchBundle) },
  { path: "/exportCharge", handler: route(exportCharge) },
  { path: "/archiveDigest", handler: route(archiveDigest) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
  { path: "/pruneManifest", handler: route(pruneManifest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
