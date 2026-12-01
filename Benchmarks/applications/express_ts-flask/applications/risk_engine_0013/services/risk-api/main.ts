import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { scoreRisk } from "./risk_score";
import { annotateThreshold } from "./annotate_threshold";
import { loadCheckpoint } from "./load_checkpoint";
import { formatSummary } from "./format_summary";
import { verifyHeader } from "./verify_header";
import { publishWindow } from "./publish_window";
import { annotateCase } from "./annotate_case";
import { summarizeReport } from "./summarize_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/scoreRisk", scoreRisk);
app.post("/annotateThreshold", annotateThreshold);
app.post("/loadCheckpoint", loadCheckpoint);
app.post("/formatSummary", formatSummary);
app.post("/verifyHeader", verifyHeader);
app.post("/publishWindow", publishWindow);
app.post("/annotateCase", annotateCase);
app.post("/summarizeReport", summarizeReport);

app.listen(3000, "0.0.0.0");
