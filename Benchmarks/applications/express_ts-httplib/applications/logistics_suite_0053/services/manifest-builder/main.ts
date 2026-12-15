import express, { Request, Response } from "express";
import session from "express-session";

import { buildManifest } from "./manifest_build";
import { resolveRoster } from "./resolve_roster";
import { annotateDigest } from "./annotate_digest";
import { compactReport } from "./compact_report";
import { verifyBundle } from "./verify_bundle";
import { archiveWindow } from "./archive_window";
import { normalizeShipment } from "./normalize_shipment";
import { formatIndex } from "./format_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/buildManifest", handler: buildManifest },
  { path: "/resolveRoster", handler: resolveRoster },
  { path: "/annotateDigest", handler: annotateDigest },
  { path: "/compactReport", handler: compactReport },
  { path: "/verifyBundle", handler: verifyBundle },
  { path: "/archiveWindow", handler: archiveWindow },
  { path: "/normalizeShipment", handler: normalizeShipment },
  { path: "/formatIndex", handler: formatIndex },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
