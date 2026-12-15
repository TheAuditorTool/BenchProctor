import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { scoreAnomaly } from "./anomaly_score";
import { loadMetric } from "./load_metric";
import { renderBundle } from "./render_bundle";
import { formatWindow } from "./format_window";
import { publishTrace } from "./publish_trace";
import { pruneReport } from "./prune_report";
import { pruneAlert } from "./prune_alert";
import { auditHeader } from "./audit_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/scoreAnomaly", scoreAnomaly);
app.post("/loadMetric", loadMetric);
app.post("/renderBundle", renderBundle);
app.post("/formatWindow", formatWindow);
app.post("/publishTrace", publishTrace);
app.post("/pruneReport", pruneReport);
app.post("/pruneAlert", pruneAlert);
app.post("/auditHeader", auditHeader);

app.listen(3000, "0.0.0.0");
