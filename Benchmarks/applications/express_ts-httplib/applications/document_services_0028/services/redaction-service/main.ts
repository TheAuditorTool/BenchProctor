import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { applyRedaction } from "./redaction_apply";
import { validateRedaction } from "./validate_redaction";
import { verifyReport } from "./verify_report";
import { formatBatch } from "./format_batch";
import { exportSnapshot } from "./export_snapshot";
import { enrichSchedule } from "./enrich_schedule";
import { pruneProfile } from "./prune_profile";
import { reconcileLedger } from "./reconcile_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/applyRedaction", express.Router({ mergeParams: true }).post("/", applyRedaction));
app.use("/validateRedaction/:id", express.Router({ mergeParams: true }).post("/", validateRedaction));
app.use("/verifyReport", express.Router({ mergeParams: true }).post("/", verifyReport));
app.use("/formatBatch", express.Router({ mergeParams: true }).post("/", formatBatch));
app.use("/exportSnapshot", express.Router({ mergeParams: true }).post("/", exportSnapshot));
app.use("/enrichSchedule", express.Router({ mergeParams: true }).post("/", enrichSchedule));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", pruneProfile));
app.use("/reconcileLedger", express.Router({ mergeParams: true }).post("/", reconcileLedger));

app.listen(3000, "0.0.0.0");
