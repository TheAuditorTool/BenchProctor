import express, { Request, Response } from "express";
import session from "express-session";

import { computeTax } from "./tax_rate";
import { formatBatch } from "./format_batch";
import { auditSummary } from "./audit_summary";
import { buildLedger } from "./build_ledger";
import { loadStatement } from "./load_statement";
import { pruneCharge } from "./prune_charge";
import { pruneDunning } from "./prune_dunning";
import { loadDigest } from "./load_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/computeTax", computeTax);
app.post("/formatBatch", formatBatch);
app.post("/auditSummary", auditSummary);
app.post("/buildLedger", buildLedger);
app.post("/loadStatement", loadStatement);
app.post("/pruneCharge", pruneCharge);
app.post("/pruneDunning", pruneDunning);
app.post("/loadDigest", loadDigest);

app.listen(3000, "0.0.0.0");
