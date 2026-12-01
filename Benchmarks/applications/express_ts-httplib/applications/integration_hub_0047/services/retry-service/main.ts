import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { queueRetry } from "./retry_queue";
import { resolveProfile } from "./resolve_profile";
import { archiveSchedule } from "./archive_schedule";
import { reconcileConnector } from "./reconcile_connector";
import { buildConnector } from "./build_connector";
import { compactSchedule } from "./compact_schedule";
import { validatePartner } from "./validate_partner";
import { verifySummary } from "./verify_summary";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/queueRetry", route(queueRetry));
app.post("/resolveProfile", route(resolveProfile));
app.post("/archiveSchedule", route(archiveSchedule));
app.post("/reconcileConnector", route(reconcileConnector));
app.post("/buildConnector", route(buildConnector));
app.post("/compactSchedule", route(compactSchedule));
app.post("/validatePartner", route(validatePartner));
app.post("/verifySummary", route(verifySummary));

app.listen(3000, "0.0.0.0");
