import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { lookupOrder } from "./order_lookup";
import { loadReceipt } from "./load_receipt";
import { verifyBundle } from "./verify_bundle";
import { reconcileLedger } from "./reconcile_ledger";
import { resolveHeader } from "./resolve_header";
import { rotateIndex } from "./rotate_index";
import { enrichWindow } from "./enrich_window";
import { reconcileReport } from "./reconcile_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupOrder", route(lookupOrder));
app.post("/loadReceipt", route(loadReceipt));
app.post("/verifyBundle", route(verifyBundle));
app.post("/reconcileLedger", route(reconcileLedger));
app.post("/resolveHeader", route(resolveHeader));
app.post("/rotateIndex", route(rotateIndex));
app.post("/enrichWindow", route(enrichWindow));
app.post("/reconcileReport/:id", route(reconcileReport));

app.listen(3000, "0.0.0.0");
