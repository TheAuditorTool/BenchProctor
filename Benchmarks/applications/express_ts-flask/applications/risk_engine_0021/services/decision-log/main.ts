import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordDecision", route(recordDecision));
app.post("/verifySummary", route(verifySummary));
app.post("/normalizeCase", route(normalizeCase));
app.post("/mergeRoster", route(mergeRoster));
app.post("/annotateDecision", route(annotateDecision));
app.post("/fetchConfig", route(fetchConfig));
app.post("/summarizeDecision", route(summarizeDecision));
app.post("/auditRule", route(auditRule));

app.listen(3000, "0.0.0.0");
