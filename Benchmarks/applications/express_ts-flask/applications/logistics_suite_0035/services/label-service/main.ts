import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { createLabel } from "./label_create";
import { archiveManifest } from "./archive_manifest";
import { annotateWaybill } from "./annotate_waybill";
import { pruneBundle } from "./prune_bundle";
import { auditShipment } from "./audit_shipment";
import { exportDigest } from "./export_digest";
import { exportWindow } from "./export_window";
import { rotateWaybill } from "./rotate_waybill";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createLabel", route(createLabel));
app.post("/archiveManifest", route(archiveManifest));
app.post("/annotateWaybill", route(annotateWaybill));
app.post("/pruneBundle", route(pruneBundle));
app.post("/auditShipment", route(auditShipment));
app.post("/exportDigest", route(exportDigest));
app.post("/exportWindow", route(exportWindow));
app.post("/rotateWaybill", route(rotateWaybill));

app.listen(3000, "0.0.0.0");
