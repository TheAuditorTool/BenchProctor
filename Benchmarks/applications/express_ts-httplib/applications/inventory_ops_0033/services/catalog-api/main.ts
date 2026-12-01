import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { lookupSku } from "./sku_lookup";
import { reconcileHeader } from "./reconcile_header";
import { renderReservation } from "./render_reservation";
import { archiveWindow } from "./archive_window";
import { normalizeLedger } from "./normalize_ledger";
import { exportProfile } from "./export_profile";
import { renderReceipt } from "./render_receipt";
import { archiveRecord } from "./archive_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupSku", lookupSku);
app.post("/reconcileHeader", reconcileHeader);
app.post("/renderReservation", renderReservation);
app.post("/archiveWindow", archiveWindow);
app.post("/normalizeLedger", normalizeLedger);
app.post("/exportProfile", exportProfile);
app.post("/renderReceipt", renderReceipt);
app.post("/archiveRecord", archiveRecord);

app.listen(3000, "0.0.0.0");
