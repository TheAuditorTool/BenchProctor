import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { createLabel } from "./label_create";
import { summarizeReport } from "./summarize_report";
import { compactCarrier } from "./compact_carrier";
import { publishSchedule } from "./publish_schedule";
import { auditShipment } from "./audit_shipment";
import { enrichConfig } from "./enrich_config";
import { formatSchedule } from "./format_schedule";
import { exportCarrier } from "./export_carrier";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/createLabel").post(route(createLabel));
app.route("/summarizeReport").post(route(summarizeReport));
app.route("/compactCarrier").post(route(compactCarrier));
app.route("/publishSchedule").post(route(publishSchedule));
app.route("/auditShipment").post(route(auditShipment));
app.route("/enrichConfig").post(route(enrichConfig));
app.route("/formatSchedule").post(route(formatSchedule));
app.route("/exportCarrier").post(route(exportCarrier));

app.listen(3000, "0.0.0.0");
