import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { triageAlert } from "./alert_triage";
import { exportSchedule } from "./export_schedule";
import { buildDigest } from "./build_digest";
import { archiveCase } from "./archive_case";
import { formatHeader } from "./format_header";
import { publishIndex } from "./publish_index";
import { verifyProfile } from "./verify_profile";
import { verifyReceipt } from "./verify_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/triageAlert", triageAlert);
app.post("/exportSchedule", exportSchedule);
app.post("/buildDigest", buildDigest);
app.post("/archiveCase", archiveCase);
app.post("/formatHeader", formatHeader);
app.post("/publishIndex", publishIndex);
app.post("/verifyProfile", verifyProfile);
app.post("/verifyReceipt", verifyReceipt);

app.listen(3000, "0.0.0.0");
