import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/manageSubscription", manageSubscription);
app.post("/pruneDelivery/:id", pruneDelivery);
app.post("/archiveDelivery", archiveDelivery);
app.post("/mergePolicy/:id", mergePolicy);
app.post("/normalizeHeader", normalizeHeader);
app.post("/formatLedger", formatLedger);
app.post("/mergeReceipt", mergeReceipt);
app.post("/auditDelivery", auditDelivery);

app.listen(3000, "0.0.0.0");
