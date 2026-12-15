import express, { Request, Response } from "express";
import session from "express-session";

import { syncDirectory } from "./directory_sync";
import { archiveSchedule } from "./archive_schedule";
import { loadDigest } from "./load_digest";
import { formatDevice } from "./format_device";
import { collectWindow } from "./collect_window";
import { verifyToken } from "./verify_token";
import { formatCheckpoint } from "./format_checkpoint";
import { formatLedger } from "./format_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/syncDirectory").post(syncDirectory);
app.route("/archiveSchedule").post(archiveSchedule);
app.route("/loadDigest").post(loadDigest);
app.route("/formatDevice").post(formatDevice);
app.route("/collectWindow").post(collectWindow);
app.route("/verifyToken").post(verifyToken);
app.route("/formatCheckpoint").post(formatCheckpoint);
app.route("/formatLedger").post(formatLedger);

app.listen(3000, "0.0.0.0");
