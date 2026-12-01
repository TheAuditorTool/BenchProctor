import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupSku", route(lookupSku));
app.post("/reconcileHeader", route(reconcileHeader));
app.post("/renderReservation", route(renderReservation));
app.post("/archiveWindow", route(archiveWindow));
app.post("/normalizeLedger", route(normalizeLedger));
app.post("/exportProfile/:id", route(exportProfile));
app.post("/renderReceipt", route(renderReceipt));
app.post("/archiveRecord", route(archiveRecord));

app.listen(3000, "0.0.0.0");
