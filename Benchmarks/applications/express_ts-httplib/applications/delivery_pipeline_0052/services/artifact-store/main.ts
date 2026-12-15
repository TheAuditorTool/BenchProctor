import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { publishArtifact } from "./artifact_publish";
import { auditHeader } from "./audit_header";
import { formatPolicy } from "./format_policy";
import { buildArtifact } from "./build_artifact";
import { enrichSchedule } from "./enrich_schedule";
import { enrichSnapshot } from "./enrich_snapshot";
import { compactCheckpoint } from "./compact_checkpoint";
import { buildRoster } from "./build_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/publishArtifact").post(publishArtifact);
app.route("/auditHeader").post(auditHeader);
app.route("/formatPolicy").post(formatPolicy);
app.route("/buildArtifact").post(buildArtifact);
app.route("/enrichSchedule/:id").post(enrichSchedule);
app.route("/enrichSnapshot").post(enrichSnapshot);
app.route("/compactCheckpoint").post(compactCheckpoint);
app.route("/buildRoster").post(buildRoster);

app.listen(3000, "0.0.0.0");
