import express, { Request, Response } from "express";
import session from "express-session";

import { runDeploy } from "./deploy_run";
import { publishSchedule } from "./publish_schedule";
import { reconcileBundle } from "./reconcile_bundle";
import { enrichSummary } from "./enrich_summary";
import { renderSummary } from "./render_summary";
import { publishReport } from "./publish_report";
import { renderRelease } from "./render_release";
import { validateApproval } from "./validate_approval";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/runDeploy", express.Router({ mergeParams: true }).post("/", runDeploy));
app.use("/publishSchedule/:id", express.Router({ mergeParams: true }).post("/", publishSchedule));
app.use("/reconcileBundle", express.Router({ mergeParams: true }).post("/", reconcileBundle));
app.use("/enrichSummary", express.Router({ mergeParams: true }).post("/", enrichSummary));
app.use("/renderSummary", express.Router({ mergeParams: true }).post("/", renderSummary));
app.use("/publishReport", express.Router({ mergeParams: true }).post("/", publishReport));
app.use("/renderRelease", express.Router({ mergeParams: true }).post("/", renderRelease));
app.use("/validateApproval", express.Router({ mergeParams: true }).post("/", validateApproval));

app.listen(3000, "0.0.0.0");
