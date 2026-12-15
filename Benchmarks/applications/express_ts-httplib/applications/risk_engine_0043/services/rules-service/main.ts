import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { evaluateRule } from "./rule_evaluate";
import { pruneSchedule } from "./prune_schedule";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { validateBundle } from "./validate_bundle";
import { normalizeLedger } from "./normalize_ledger";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { pruneReport } from "./prune_report";
import { enrichRecord } from "./enrich_record";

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
app.route("/evaluateRule").post(route(evaluateRule));
app.route("/pruneSchedule").post(route(pruneSchedule));
app.route("/normalizeCheckpoint").post(route(normalizeCheckpoint));
app.route("/validateBundle").post(route(validateBundle));
app.route("/normalizeLedger").post(route(normalizeLedger));
app.route("/rotateCheckpoint").post(route(rotateCheckpoint));
app.route("/pruneReport").post(route(pruneReport));
app.route("/enrichRecord").post(route(enrichRecord));

app.listen(3000, "0.0.0.0");
