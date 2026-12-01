import express, { NextFunction, Request, Response } from "express";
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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/computeTax", route(computeTax));
app.post("/formatBatch", route(formatBatch));
app.post("/auditSummary", route(auditSummary));
app.post("/buildLedger", route(buildLedger));
app.post("/loadStatement", route(loadStatement));
app.post("/pruneCharge", route(pruneCharge));
app.post("/pruneDunning", route(pruneDunning));
app.post("/loadDigest", route(loadDigest));

app.listen(3000, "0.0.0.0");
