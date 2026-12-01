import express, { Request, Response } from "express";
import session from "express-session";

import { trackPresence } from "./presence_track";
import { compactLedger } from "./compact_ledger";
import { publishMembership } from "./publish_membership";
import { archiveWorkspace } from "./archive_workspace";
import { normalizeComment } from "./normalize_comment";
import { annotateIndex } from "./annotate_index";
import { normalizeWindow } from "./normalize_window";
import { enrichManifest } from "./enrich_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/trackPresence", trackPresence);
app.post("/compactLedger", compactLedger);
app.post("/publishMembership", publishMembership);
app.post("/archiveWorkspace", archiveWorkspace);
app.post("/normalizeComment", normalizeComment);
app.post("/annotateIndex", annotateIndex);
app.post("/normalizeWindow", normalizeWindow);
app.post("/enrichManifest", enrichManifest);

app.listen(3000, "0.0.0.0");
