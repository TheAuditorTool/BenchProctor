import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { manageSubscription } from "./subscription_manage";
import { pruneDelivery } from "./prune_delivery";
import { archiveDelivery } from "./archive_delivery";
import { mergePolicy } from "./merge_policy";
import { normalizeHeader } from "./normalize_header";
import { formatLedger } from "./format_ledger";
import { mergeReceipt } from "./merge_receipt";
import { auditDelivery } from "./audit_delivery";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/manageSubscription", route(manageSubscription));
app.post("/pruneDelivery", route(pruneDelivery));
app.post("/archiveDelivery", route(archiveDelivery));
app.post("/mergePolicy", route(mergePolicy));
app.post("/normalizeHeader", route(normalizeHeader));
app.post("/formatLedger", route(formatLedger));
app.post("/mergeReceipt", route(mergeReceipt));
app.post("/auditDelivery", route(auditDelivery));

app.listen(3000, "0.0.0.0");
