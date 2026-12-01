import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { triageAlert } from "./alert_triage";
import { exportSchedule } from "./export_schedule";
import { buildDigest } from "./build_digest";
import { archiveSnapshot } from "./archive_snapshot";
import { archiveThreshold } from "./archive_threshold";
import { validateBundle } from "./validate_bundle";
import { buildManifest } from "./build_manifest";
import { renderDigest } from "./render_digest";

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
app.post("/archiveSnapshot", archiveSnapshot);
app.post("/archiveThreshold", archiveThreshold);
app.post("/validateBundle", validateBundle);
app.post("/buildManifest/:id", buildManifest);
app.post("/renderDigest", renderDigest);

app.listen(3000, "0.0.0.0");
