import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { appendAudit } from "./audit_append";
import { loadLedger } from "./load_ledger";
import { enrichLedger } from "./enrich_ledger";
import { compactReport } from "./compact_report";
import { loadPolicy } from "./load_policy";
import { loadThreshold } from "./load_threshold";
import { enrichSnapshot } from "./enrich_snapshot";
import { formatThreshold } from "./format_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/appendAudit", appendAudit);
app.post("/loadLedger", loadLedger);
app.post("/enrichLedger", enrichLedger);
app.post("/compactReport", compactReport);
app.post("/loadPolicy", loadPolicy);
app.post("/loadThreshold", loadThreshold);
app.post("/enrichSnapshot", enrichSnapshot);
app.post("/formatThreshold", formatThreshold);

app.listen(3000, "0.0.0.0");
