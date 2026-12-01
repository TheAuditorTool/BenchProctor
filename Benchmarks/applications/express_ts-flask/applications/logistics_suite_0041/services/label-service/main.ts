import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { createLabel } from "./label_create";
import { buildThreshold } from "./build_threshold";
import { pruneRoster } from "./prune_roster";
import { collectRoster } from "./collect_roster";
import { mergeDigest } from "./merge_digest";
import { exportWindow } from "./export_window";
import { loadSummary } from "./load_summary";
import { formatReport } from "./format_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createLabel", route(createLabel));
app.post("/buildThreshold", route(buildThreshold));
app.post("/pruneRoster", route(pruneRoster));
app.post("/collectRoster", route(collectRoster));
app.post("/mergeDigest", route(mergeDigest));
app.post("/exportWindow", route(exportWindow));
app.post("/loadSummary", route(loadSummary));
app.post("/formatReport", route(formatReport));

app.listen(3000, "0.0.0.0");
