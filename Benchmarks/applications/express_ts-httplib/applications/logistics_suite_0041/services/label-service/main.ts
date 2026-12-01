import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createLabel", createLabel);
app.post("/buildThreshold", buildThreshold);
app.post("/pruneRoster/:id", pruneRoster);
app.post("/collectRoster", collectRoster);
app.post("/mergeDigest", mergeDigest);
app.post("/exportWindow", exportWindow);
app.post("/loadSummary", loadSummary);
app.post("/formatReport", formatReport);

app.listen(3000, "0.0.0.0");
