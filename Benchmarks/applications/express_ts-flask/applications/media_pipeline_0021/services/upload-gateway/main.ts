import express, { Request, Response } from "express";
import session from "express-session";

import { uploadAsset } from "./asset_upload";
import { compactSchedule } from "./compact_schedule";
import { collectLedger } from "./collect_ledger";
import { loadSnapshot } from "./load_snapshot";
import { compactRecord } from "./compact_record";
import { collectHeader } from "./collect_header";
import { mergeReceipt } from "./merge_receipt";
import { verifyReceipt } from "./verify_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadAsset", uploadAsset);
app.post("/compactSchedule", compactSchedule);
app.post("/collectLedger", collectLedger);
app.post("/loadSnapshot", loadSnapshot);
app.post("/compactRecord", compactRecord);
app.post("/collectHeader", collectHeader);
app.post("/mergeReceipt", mergeReceipt);
app.post("/verifyReceipt", verifyReceipt);

app.listen(3000, "0.0.0.0");
