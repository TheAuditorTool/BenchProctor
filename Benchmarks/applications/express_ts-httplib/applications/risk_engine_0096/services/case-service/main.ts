import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { openCase } from "./case_open";
import { publishSchedule } from "./publish_schedule";
import { archiveCase } from "./archive_case";
import { rotateSchedule } from "./rotate_schedule";
import { enrichReport } from "./enrich_report";
import { enrichWindow } from "./enrich_window";
import { validateBundle } from "./validate_bundle";
import { normalizeDigest } from "./normalize_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/openCase").post(route(openCase));
app.route("/publishSchedule").post(route(publishSchedule));
app.route("/archiveCase").post(route(archiveCase));
app.route("/rotateSchedule").post(route(rotateSchedule));
app.route("/enrichReport").post(route(enrichReport));
app.route("/enrichWindow").post(route(enrichWindow));
app.route("/validateBundle").post(route(validateBundle));
app.route("/normalizeDigest").post(route(normalizeDigest));

app.listen(3000, "0.0.0.0");
