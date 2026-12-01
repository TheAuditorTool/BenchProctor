import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { manageSubscription } from "./subscription_manage";
import { resolveMessage } from "./resolve_message";
import { rotateRecord } from "./rotate_record";
import { enrichSchedule } from "./enrich_schedule";
import { enrichDigest } from "./enrich_digest";
import { validateManifest } from "./validate_manifest";
import { exportReport } from "./export_report";
import { publishRecord } from "./publish_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/manageSubscription", route(manageSubscription));
app.post("/resolveMessage", route(resolveMessage));
app.post("/rotateRecord", route(rotateRecord));
app.post("/enrichSchedule", route(enrichSchedule));
app.post("/enrichDigest", route(enrichDigest));
app.post("/validateManifest", route(validateManifest));
app.post("/exportReport", route(exportReport));
app.post("/publishRecord", route(publishRecord));

app.listen(3000, "0.0.0.0");
