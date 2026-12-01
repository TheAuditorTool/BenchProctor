import express, { Request, Response } from "express";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/registerPartner", registerPartner);
app.post("/mergeBatch", mergeBatch);
app.post("/loadRecord", loadRecord);
app.post("/auditBatch", auditBatch);
app.post("/verifyReceipt", verifyReceipt);
app.post("/loadManifest", loadManifest);
app.post("/resolveWindow", resolveWindow);
app.post("/reconcileConnector", reconcileConnector);

app.listen(3000, "0.0.0.0");
