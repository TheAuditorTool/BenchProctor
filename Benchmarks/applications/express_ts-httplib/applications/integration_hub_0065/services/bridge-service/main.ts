import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { bridgeQueue } from "./queue_bridge";
import { loadRoster } from "./load_roster";
import { validateRecord } from "./validate_record";
import { mergeSummary } from "./merge_summary";
import { publishManifest } from "./publish_manifest";
import { reconcileProfile } from "./reconcile_profile";
import { mergeBatch } from "./merge_batch";
import { archiveConfig } from "./archive_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/bridgeQueue", express.Router({ mergeParams: true }).post("/", bridgeQueue));
app.use("/loadRoster", express.Router({ mergeParams: true }).post("/", loadRoster));
app.use("/validateRecord", express.Router({ mergeParams: true }).post("/", validateRecord));
app.use("/mergeSummary", express.Router({ mergeParams: true }).post("/", mergeSummary));
app.use("/publishManifest", express.Router({ mergeParams: true }).post("/", publishManifest));
app.use("/reconcileProfile", express.Router({ mergeParams: true }).post("/", reconcileProfile));
app.use("/mergeBatch", express.Router({ mergeParams: true }).post("/", mergeBatch));
app.use("/archiveConfig", express.Router({ mergeParams: true }).post("/", archiveConfig));

app.listen(3000, "0.0.0.0");
