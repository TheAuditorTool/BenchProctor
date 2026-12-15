import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { createSession } from "./session_create";
import { fetchRecord } from "./fetch_record";
import { archiveThreshold } from "./archive_threshold";
import { resolveSnapshot } from "./resolve_snapshot";
import { mergeDigest } from "./merge_digest";
import { resolveSchedule } from "./resolve_schedule";
import { archiveSnapshot } from "./archive_snapshot";
import { validateConsent } from "./validate_consent";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createSession", createSession);
app.post("/fetchRecord", fetchRecord);
app.post("/archiveThreshold", archiveThreshold);
app.post("/resolveSnapshot", resolveSnapshot);
app.post("/mergeDigest", mergeDigest);
app.post("/resolveSchedule", resolveSchedule);
app.post("/archiveSnapshot", archiveSnapshot);
app.post("/validateConsent", validateConsent);

app.listen(3000, "0.0.0.0");
