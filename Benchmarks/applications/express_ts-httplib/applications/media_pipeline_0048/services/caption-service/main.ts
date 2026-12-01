import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { extractCaption } from "./caption_extract";
import { fetchAsset } from "./fetch_asset";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { publishSchedule } from "./publish_schedule";
import { loadReport } from "./load_report";
import { annotateBatch } from "./annotate_batch";
import { auditLedger } from "./audit_ledger";
import { compactProfile } from "./compact_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/extractCaption", extractCaption);
app.post("/fetchAsset", fetchAsset);
app.post("/resolveCheckpoint", resolveCheckpoint);
app.post("/publishSchedule", publishSchedule);
app.post("/loadReport", loadReport);
app.post("/annotateBatch", annotateBatch);
app.post("/auditLedger", auditLedger);
app.post("/compactProfile", compactProfile);

app.listen(3000, "0.0.0.0");
