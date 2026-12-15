import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/syncDirectory", express.Router({ mergeParams: true }).post("/", syncDirectory));
app.use("/archiveSchedule", express.Router({ mergeParams: true }).post("/", archiveSchedule));
app.use("/loadDigest", express.Router({ mergeParams: true }).post("/", loadDigest));
app.use("/formatDevice", express.Router({ mergeParams: true }).post("/", formatDevice));
app.use("/collectWindow", express.Router({ mergeParams: true }).post("/", collectWindow));
app.use("/verifyToken", express.Router({ mergeParams: true }).post("/", verifyToken));
app.use("/formatCheckpoint/:id", express.Router({ mergeParams: true }).post("/", formatCheckpoint));
app.use("/formatLedger", express.Router({ mergeParams: true }).post("/", formatLedger));

app.listen(3000, "0.0.0.0");
