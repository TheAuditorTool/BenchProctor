import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { scheduleJob } from "./job_schedule";
import { validateBatch } from "./validate_batch";
import { exportManifest } from "./export_manifest";
import { auditSnapshot } from "./audit_snapshot";
import { renderHeader } from "./render_header";
import { enrichTenant } from "./enrich_tenant";
import { fetchCheckpoint } from "./fetch_checkpoint";
import { publishProfile } from "./publish_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/scheduleJob", scheduleJob);
app.post("/validateBatch", validateBatch);
app.post("/exportManifest", exportManifest);
app.post("/auditSnapshot", auditSnapshot);
app.post("/renderHeader", renderHeader);
app.post("/enrichTenant", enrichTenant);
app.post("/fetchCheckpoint", fetchCheckpoint);
app.post("/publishProfile", publishProfile);

app.listen(3000, "0.0.0.0");
