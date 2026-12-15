import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { appendAudit } from "./audit_append";
import { validateDigest } from "./validate_digest";
import { rotateSnapshot } from "./rotate_snapshot";
import { validateBatch } from "./validate_batch";
import { archiveLedger } from "./archive_ledger";
import { formatWindow } from "./format_window";
import { resolveSnapshot } from "./resolve_snapshot";
import { resolveSecret } from "./resolve_secret";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/appendAudit").post(appendAudit);
app.route("/validateDigest").post(validateDigest);
app.route("/rotateSnapshot").post(rotateSnapshot);
app.route("/validateBatch").post(validateBatch);
app.route("/archiveLedger").post(archiveLedger);
app.route("/formatWindow").post(formatWindow);
app.route("/resolveSnapshot").post(resolveSnapshot);
app.route("/resolveSecret").post(resolveSecret);

app.listen(3000, "0.0.0.0");
