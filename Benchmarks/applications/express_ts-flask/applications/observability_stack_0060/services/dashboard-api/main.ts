import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { queryDashboard } from "./dashboard_query";
import { resolveReceipt } from "./resolve_receipt";
import { normalizeMetric } from "./normalize_metric";
import { verifyAlert } from "./verify_alert";
import { buildDigest } from "./build_digest";
import { publishSummary } from "./publish_summary";
import { formatTrace } from "./format_trace";
import { mergeReceipt } from "./merge_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/queryDashboard", queryDashboard);
app.post("/resolveReceipt", resolveReceipt);
app.post("/normalizeMetric", normalizeMetric);
app.post("/verifyAlert", verifyAlert);
app.post("/buildDigest", buildDigest);
app.post("/publishSummary", publishSummary);
app.post("/formatTrace", formatTrace);
app.post("/mergeReceipt", mergeReceipt);

app.listen(3000, "0.0.0.0");
