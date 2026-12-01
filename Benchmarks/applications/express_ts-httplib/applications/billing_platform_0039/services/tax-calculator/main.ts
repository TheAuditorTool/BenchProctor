import express, { Request, Response } from "express";
import session from "express-session";

import { computeTax } from "./tax_rate";
import { formatBatch } from "./format_batch";
import { auditManifest } from "./audit_manifest";
import { fetchSummary } from "./fetch_summary";
import { buildHeader } from "./build_header";
import { enrichRoster } from "./enrich_roster";
import { resolveRecord } from "./resolve_record";
import { auditDigest } from "./audit_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/computeTax", computeTax);
app.post("/formatBatch/:id", formatBatch);
app.post("/auditManifest", auditManifest);
app.post("/fetchSummary", fetchSummary);
app.post("/buildHeader/:id", buildHeader);
app.post("/enrichRoster", enrichRoster);
app.post("/resolveRecord", resolveRecord);
app.post("/auditDigest/:id", auditDigest);

app.listen(3000, "0.0.0.0");
