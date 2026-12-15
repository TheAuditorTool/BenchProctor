import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { streamActivity } from "./activity_stream";
import { mergeSnapshot } from "./merge_snapshot";
import { formatSchedule } from "./format_schedule";
import { buildConfig } from "./build_config";
import { annotateRecord } from "./annotate_record";
import { exportProfile } from "./export_profile";
import { verifyReceipt } from "./verify_receipt";
import { annotateBatch } from "./annotate_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/streamActivity", express.Router({ mergeParams: true }).post("/", route(streamActivity)));
app.use("/mergeSnapshot", express.Router({ mergeParams: true }).post("/", route(mergeSnapshot)));
app.use("/formatSchedule", express.Router({ mergeParams: true }).post("/", route(formatSchedule)));
app.use("/buildConfig", express.Router({ mergeParams: true }).post("/", route(buildConfig)));
app.use("/annotateRecord", express.Router({ mergeParams: true }).post("/", route(annotateRecord)));
app.use("/exportProfile", express.Router({ mergeParams: true }).post("/", route(exportProfile)));
app.use("/verifyReceipt", express.Router({ mergeParams: true }).post("/", route(verifyReceipt)));
app.use("/annotateBatch", express.Router({ mergeParams: true }).post("/", route(annotateBatch)));

app.listen(3000, "0.0.0.0");
