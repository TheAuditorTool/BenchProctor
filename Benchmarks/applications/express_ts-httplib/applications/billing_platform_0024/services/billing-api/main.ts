import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { submitInvoice } from "./invoice_intake";
import { archiveReceipt } from "./archive_receipt";
import { summarizeRoster } from "./summarize_roster";
import { annotateThreshold } from "./annotate_threshold";
import { validateThreshold } from "./validate_threshold";
import { mergeConfig } from "./merge_config";
import { collectStatement } from "./collect_statement";
import { rotateRecord } from "./rotate_record";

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
app.post("/submitInvoice", route(submitInvoice));
app.post("/archiveReceipt", route(archiveReceipt));
app.post("/summarizeRoster", route(summarizeRoster));
app.post("/annotateThreshold", route(annotateThreshold));
app.post("/validateThreshold", route(validateThreshold));
app.post("/mergeConfig", route(mergeConfig));
app.post("/collectStatement", route(collectStatement));
app.post("/rotateRecord", route(rotateRecord));

app.listen(3000, "0.0.0.0");
