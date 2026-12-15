import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { bridgeQueue } from "./queue_bridge";
import { formatSnapshot } from "./format_snapshot";
import { publishThreshold } from "./publish_threshold";
import { enrichManifest } from "./enrich_manifest";
import { auditConnector } from "./audit_connector";
import { verifyReceipt } from "./verify_receipt";
import { summarizeBundle } from "./summarize_bundle";
import { collectSchedule } from "./collect_schedule";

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
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/formatSnapshot", route(formatSnapshot));
app.post("/publishThreshold", route(publishThreshold));
app.post("/enrichManifest", route(enrichManifest));
app.post("/auditConnector", route(auditConnector));
app.post("/verifyReceipt", route(verifyReceipt));
app.post("/summarizeBundle", route(summarizeBundle));
app.post("/collectSchedule/:id", route(collectSchedule));

app.listen(3000, "0.0.0.0");
