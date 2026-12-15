import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { submitInvoice } from "./invoice_intake";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { validateSnapshot } from "./validate_snapshot";
import { collectManifest } from "./collect_manifest";
import { fetchSchedule } from "./fetch_schedule";
import { annotateBatch } from "./annotate_batch";
import { validateSummary } from "./validate_summary";
import { publishThreshold } from "./publish_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/submitInvoice", express.Router({ mergeParams: true }).post("/", route(submitInvoice)));
app.use("/reconcileCheckpoint", express.Router({ mergeParams: true }).post("/", route(reconcileCheckpoint)));
app.use("/validateSnapshot", express.Router({ mergeParams: true }).post("/", route(validateSnapshot)));
app.use("/collectManifest", express.Router({ mergeParams: true }).post("/", route(collectManifest)));
app.use("/fetchSchedule", express.Router({ mergeParams: true }).post("/", route(fetchSchedule)));
app.use("/annotateBatch", express.Router({ mergeParams: true }).post("/", route(annotateBatch)));
app.use("/validateSummary", express.Router({ mergeParams: true }).post("/", route(validateSummary)));
app.use("/publishThreshold", express.Router({ mergeParams: true }).post("/", route(publishThreshold)));

app.listen(3000, "0.0.0.0");
