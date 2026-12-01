import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { registerPartner } from "./partner_register";
import { mergeBatch } from "./merge_batch";
import { loadRecord } from "./load_record";
import { auditBatch } from "./audit_batch";
import { verifyReceipt } from "./verify_receipt";
import { loadManifest } from "./load_manifest";
import { resolveWindow } from "./resolve_window";
import { reconcileConnector } from "./reconcile_connector";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/registerPartner", route(registerPartner));
app.post("/mergeBatch", route(mergeBatch));
app.post("/loadRecord", route(loadRecord));
app.post("/auditBatch", route(auditBatch));
app.post("/verifyReceipt/:id", route(verifyReceipt));
app.post("/loadManifest", route(loadManifest));
app.post("/resolveWindow", route(resolveWindow));
app.post("/reconcileConnector/:id", route(reconcileConnector));

app.listen(3000, "0.0.0.0");
