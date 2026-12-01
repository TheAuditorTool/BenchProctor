import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { scoreRisk } from "./risk_score";
import { annotateThreshold } from "./annotate_threshold";
import { loadCheckpoint } from "./load_checkpoint";
import { exportSummary } from "./export_summary";
import { reconcileSchedule } from "./reconcile_schedule";
import { verifyDigest } from "./verify_digest";
import { pruneIndex } from "./prune_index";
import { exportSnapshot } from "./export_snapshot";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/scoreRisk", scoreRisk);
app.post("/annotateThreshold", annotateThreshold);
app.post("/loadCheckpoint/:id", loadCheckpoint);
app.post("/exportSummary", exportSummary);
app.post("/reconcileSchedule", reconcileSchedule);
app.post("/verifyDigest", verifyDigest);
app.post("/pruneIndex", pruneIndex);
app.post("/exportSnapshot", exportSnapshot);

app.listen(3000, "0.0.0.0");
