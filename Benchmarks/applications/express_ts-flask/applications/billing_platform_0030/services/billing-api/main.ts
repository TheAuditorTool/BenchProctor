import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { submitInvoice } from "./invoice_intake";
import { collectRecord } from "./collect_record";
import { resolveSchedule } from "./resolve_schedule";
import { buildWindow } from "./build_window";
import { fetchDunning } from "./fetch_dunning";
import { exportLedger } from "./export_ledger";
import { summarizeDigest } from "./summarize_digest";
import { fetchDigest } from "./fetch_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/submitInvoice", route(submitInvoice));
app.post("/collectRecord", route(collectRecord));
app.post("/resolveSchedule", route(resolveSchedule));
app.post("/buildWindow", route(buildWindow));
app.post("/fetchDunning", route(fetchDunning));
app.post("/exportLedger", route(exportLedger));
app.post("/summarizeDigest", route(summarizeDigest));
app.post("/fetchDigest", route(fetchDigest));

app.listen(3000, "0.0.0.0");
