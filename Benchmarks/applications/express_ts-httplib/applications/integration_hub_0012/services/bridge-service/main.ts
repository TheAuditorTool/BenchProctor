import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { bridgeQueue } from "./queue_bridge";
import { exportPartner } from "./export_partner";
import { exportReceipt } from "./export_receipt";
import { resolveThreshold } from "./resolve_threshold";
import { collectLedger } from "./collect_ledger";
import { fetchPartner } from "./fetch_partner";
import { formatCheckpoint } from "./format_checkpoint";
import { enrichManifest } from "./enrich_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/exportPartner", route(exportPartner));
app.post("/exportReceipt", route(exportReceipt));
app.post("/resolveThreshold", route(resolveThreshold));
app.post("/collectLedger", route(collectLedger));
app.post("/fetchPartner", route(fetchPartner));
app.post("/formatCheckpoint", route(formatCheckpoint));
app.post("/enrichManifest", route(enrichManifest));

app.listen(3000, "0.0.0.0");
