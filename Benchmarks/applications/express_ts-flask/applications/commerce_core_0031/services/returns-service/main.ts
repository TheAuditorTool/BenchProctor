import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { requestReturn } from "./return_request";
import { collectReport } from "./collect_report";
import { summarizeManifest } from "./summarize_manifest";
import { verifyWindow } from "./verify_window";
import { resolveReceipt } from "./resolve_receipt";
import { formatThreshold } from "./format_threshold";
import { enrichLedger } from "./enrich_ledger";
import { exportWindow } from "./export_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/requestReturn", route(requestReturn));
app.post("/collectReport", route(collectReport));
app.post("/summarizeManifest", route(summarizeManifest));
app.post("/verifyWindow", route(verifyWindow));
app.post("/resolveReceipt", route(resolveReceipt));
app.post("/formatThreshold", route(formatThreshold));
app.post("/enrichLedger", route(enrichLedger));
app.post("/exportWindow", route(exportWindow));

app.listen(3000, "0.0.0.0");
