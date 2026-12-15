import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { queueFulfillment } from "./fulfillment_queue";
import { fetchSnapshot } from "./fetch_snapshot";
import { exportFulfillment } from "./export_fulfillment";
import { annotateCheckpoint } from "./annotate_checkpoint";
import { mergeSchedule } from "./merge_schedule";
import { auditPolicy } from "./audit_policy";
import { renderReport } from "./render_report";
import { pruneThreshold } from "./prune_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/queueFulfillment", express.Router({ mergeParams: true }).post("/", route(queueFulfillment)));
app.use("/fetchSnapshot", express.Router({ mergeParams: true }).post("/", route(fetchSnapshot)));
app.use("/exportFulfillment", express.Router({ mergeParams: true }).post("/", route(exportFulfillment)));
app.use("/annotateCheckpoint", express.Router({ mergeParams: true }).post("/", route(annotateCheckpoint)));
app.use("/mergeSchedule", express.Router({ mergeParams: true }).post("/", route(mergeSchedule)));
app.use("/auditPolicy", express.Router({ mergeParams: true }).post("/", route(auditPolicy)));
app.use("/renderReport", express.Router({ mergeParams: true }).post("/", route(renderReport)));
app.use("/pruneThreshold", express.Router({ mergeParams: true }).post("/", route(pruneThreshold)));

app.listen(3000, "0.0.0.0");
