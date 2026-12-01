import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { registerEnvironment } from "./environment_register";
import { collectThreshold } from "./collect_threshold";
import { loadArtifact } from "./load_artifact";
import { annotateCanary } from "./annotate_canary";
import { auditCheckpoint } from "./audit_checkpoint";
import { auditSchedule } from "./audit_schedule";
import { publishReceipt } from "./publish_receipt";
import { fetchRecord } from "./fetch_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/registerEnvironment", route(registerEnvironment));
app.post("/collectThreshold", route(collectThreshold));
app.post("/loadArtifact", route(loadArtifact));
app.post("/annotateCanary", route(annotateCanary));
app.post("/auditCheckpoint", route(auditCheckpoint));
app.post("/auditSchedule", route(auditSchedule));
app.post("/publishReceipt", route(publishReceipt));
app.post("/fetchRecord", route(fetchRecord));

app.listen(3000, "0.0.0.0");
