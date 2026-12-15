import express, { NextFunction, Request, Response } from "express";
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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createSession/:id", route(createSession));
app.post("/fetchRecord", route(fetchRecord));
app.post("/archiveThreshold", route(archiveThreshold));
app.post("/resolveSnapshot", route(resolveSnapshot));
app.post("/mergeDigest", route(mergeDigest));
app.post("/resolveSchedule", route(resolveSchedule));
app.post("/archiveSnapshot", route(archiveSnapshot));
app.post("/validateConsent", route(validateConsent));

app.listen(3000, "0.0.0.0");
