import express, { Request, Response } from "express";
import session from "express-session";

import { rolloutConfig } from "./config_rollout";
import { loadWindow } from "./load_window";
import { reconcileManifest } from "./reconcile_manifest";
import { fetchBatch } from "./fetch_batch";
import { formatReport } from "./format_report";
import { summarizeThreshold } from "./summarize_threshold";
import { renderSchedule } from "./render_schedule";
import { mergeManifest } from "./merge_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/rolloutConfig").post(rolloutConfig);
app.route("/loadWindow").post(loadWindow);
app.route("/reconcileManifest").post(reconcileManifest);
app.route("/fetchBatch").post(fetchBatch);
app.route("/formatReport").post(formatReport);
app.route("/summarizeThreshold").post(summarizeThreshold);
app.route("/renderSchedule").post(renderSchedule);
app.route("/mergeManifest").post(mergeManifest);

app.listen(3000, "0.0.0.0");
