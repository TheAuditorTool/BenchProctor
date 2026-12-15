import express, { Request, Response } from "express";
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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runSettlement", runSettlement);
app.post("/formatWindow", formatWindow);
app.post("/pruneWindow", pruneWindow);
app.post("/fetchBundle", fetchBundle);
app.post("/exportCharge", exportCharge);
app.post("/archiveDigest", archiveDigest);
app.post("/summarizeCheckpoint", summarizeCheckpoint);
app.post("/pruneManifest", pruneManifest);

app.listen(3000, "0.0.0.0");
