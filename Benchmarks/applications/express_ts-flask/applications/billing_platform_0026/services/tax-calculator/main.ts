import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { computeTax } from "./tax_rate";
import { renderBatch } from "./render_batch";
import { compactProfile } from "./compact_profile";
import { pruneInvoice } from "./prune_invoice";
import { exportCheckpoint } from "./export_checkpoint";
import { enrichSummary } from "./enrich_summary";
import { publishLedger } from "./publish_ledger";
import { renderPolicy } from "./render_policy";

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
app.post("/computeTax/:id", route(computeTax));
app.post("/renderBatch/:id", route(renderBatch));
app.post("/compactProfile", route(compactProfile));
app.post("/pruneInvoice", route(pruneInvoice));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/enrichSummary", route(enrichSummary));
app.post("/publishLedger", route(publishLedger));
app.post("/renderPolicy", route(renderPolicy));

app.listen(3000, "0.0.0.0");
