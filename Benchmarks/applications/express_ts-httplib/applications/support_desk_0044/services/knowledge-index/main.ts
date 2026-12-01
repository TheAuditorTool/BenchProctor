import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { searchKnowledge } from "./knowledge_search";
import { verifyManifest } from "./verify_manifest";
import { annotateSummary } from "./annotate_summary";
import { resolveProfile } from "./resolve_profile";
import { renderRoster } from "./render_roster";
import { summarizeReceipt } from "./summarize_receipt";
import { normalizePolicy } from "./normalize_policy";
import { loadCheckpoint } from "./load_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/searchKnowledge/:id", route(searchKnowledge));
app.post("/verifyManifest", route(verifyManifest));
app.post("/annotateSummary", route(annotateSummary));
app.post("/resolveProfile", route(resolveProfile));
app.post("/renderRoster", route(renderRoster));
app.post("/summarizeReceipt", route(summarizeReceipt));
app.post("/normalizePolicy", route(normalizePolicy));
app.post("/loadCheckpoint", route(loadCheckpoint));

app.listen(3000, "0.0.0.0");
