import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { pushSyndication } from "./syndication_push";
import { archivePolicy } from "./archive_policy";
import { formatConfig } from "./format_config";
import { renderProfile } from "./render_profile";
import { rotateRecord } from "./rotate_record";
import { archiveProfile } from "./archive_profile";
import { buildBatch } from "./build_batch";
import { pruneReceipt } from "./prune_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/pushSyndication", express.Router({ mergeParams: true }).post("/", pushSyndication));
app.use("/archivePolicy", express.Router({ mergeParams: true }).post("/", archivePolicy));
app.use("/formatConfig", express.Router({ mergeParams: true }).post("/", formatConfig));
app.use("/renderProfile", express.Router({ mergeParams: true }).post("/", renderProfile));
app.use("/rotateRecord", express.Router({ mergeParams: true }).post("/", rotateRecord));
app.use("/archiveProfile", express.Router({ mergeParams: true }).post("/", archiveProfile));
app.use("/buildBatch", express.Router({ mergeParams: true }).post("/", buildBatch));
app.use("/pruneReceipt", express.Router({ mergeParams: true }).post("/", pruneReceipt));

app.listen(3000, "0.0.0.0");
