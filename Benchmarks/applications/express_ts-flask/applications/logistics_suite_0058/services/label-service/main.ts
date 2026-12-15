import express, { Request, Response } from "express";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/createLabel", express.Router({ mergeParams: true }).post("/", createLabel));
app.use("/summarizeReport", express.Router({ mergeParams: true }).post("/", summarizeReport));
app.use("/compactCarrier", express.Router({ mergeParams: true }).post("/", compactCarrier));
app.use("/publishSchedule", express.Router({ mergeParams: true }).post("/", publishSchedule));
app.use("/auditShipment", express.Router({ mergeParams: true }).post("/", auditShipment));
app.use("/enrichConfig", express.Router({ mergeParams: true }).post("/", enrichConfig));
app.use("/formatSchedule", express.Router({ mergeParams: true }).post("/", formatSchedule));
app.use("/exportCarrier", express.Router({ mergeParams: true }).post("/", exportCarrier));

app.listen(3000, "0.0.0.0");
