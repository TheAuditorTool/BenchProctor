import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { rolloutConfig } from "./config_rollout";
import { resolveSummary } from "./resolve_summary";
import { fetchSecret } from "./fetch_secret";
import { exportSchedule } from "./export_schedule";
import { rotateSchedule } from "./rotate_schedule";
import { fetchReceipt } from "./fetch_receipt";
import { auditCheckpoint } from "./audit_checkpoint";
import { loadBatch } from "./load_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/rolloutConfig", route(rolloutConfig));
app.post("/resolveSummary", route(resolveSummary));
app.post("/fetchSecret", route(fetchSecret));
app.post("/exportSchedule", route(exportSchedule));
app.post("/rotateSchedule", route(rotateSchedule));
app.post("/fetchReceipt", route(fetchReceipt));
app.post("/auditCheckpoint", route(auditCheckpoint));
app.post("/loadBatch", route(loadBatch));

app.listen(3000, "0.0.0.0");
