import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { recordDecision } from "./decision_record";
import { verifySummary } from "./verify_summary";
import { normalizeCase } from "./normalize_case";
import { mergeRoster } from "./merge_roster";
import { annotateDecision } from "./annotate_decision";
import { fetchConfig } from "./fetch_config";
import { summarizeDecision } from "./summarize_decision";
import { auditRule } from "./audit_rule";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordDecision", recordDecision);
app.post("/verifySummary", verifySummary);
app.post("/normalizeCase", normalizeCase);
app.post("/mergeRoster", mergeRoster);
app.post("/annotateDecision", annotateDecision);
app.post("/fetchConfig", fetchConfig);
app.post("/summarizeDecision", summarizeDecision);
app.post("/auditRule", auditRule);

app.listen(3000, "0.0.0.0");
