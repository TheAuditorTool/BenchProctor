import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { recordBounce } from "./bounce_record";
import { resolveRoster } from "./resolve_roster";
import { exportReceipt } from "./export_receipt";
import { collectProfile } from "./collect_profile";
import { mergeChannel } from "./merge_channel";
import { reconcileWindow } from "./reconcile_window";
import { validateWindow } from "./validate_window";
import { compactReceipt } from "./compact_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordBounce", recordBounce);
app.post("/resolveRoster", resolveRoster);
app.post("/exportReceipt", exportReceipt);
app.post("/collectProfile", collectProfile);
app.post("/mergeChannel", mergeChannel);
app.post("/reconcileWindow", reconcileWindow);
app.post("/validateWindow", validateWindow);
app.post("/compactReceipt", compactReceipt);

app.listen(3000, "0.0.0.0");
