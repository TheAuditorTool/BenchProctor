import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadAsset", route(uploadAsset));
app.post("/compactSchedule", route(compactSchedule));
app.post("/collectLedger", route(collectLedger));
app.post("/loadSnapshot", route(loadSnapshot));
app.post("/compactRecord", route(compactRecord));
app.post("/collectHeader", route(collectHeader));
app.post("/mergeReceipt", route(mergeReceipt));
app.post("/verifyReceipt", route(verifyReceipt));

app.listen(3000, "0.0.0.0");
