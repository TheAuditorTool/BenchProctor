import express, { Request, Response } from "express";
import session from "express-session";

import { submitInvoice } from "./invoice_intake";
import { archiveReceipt } from "./archive_receipt";
import { summarizeRoster } from "./summarize_roster";
import { annotateThreshold } from "./annotate_threshold";
import { validateThreshold } from "./validate_threshold";
import { mergeConfig } from "./merge_config";
import { collectStatement } from "./collect_statement";
import { rotateRecord } from "./rotate_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/submitInvoice", express.Router({ mergeParams: true }).post("/", submitInvoice));
app.use("/archiveReceipt", express.Router({ mergeParams: true }).post("/", archiveReceipt));
app.use("/summarizeRoster", express.Router({ mergeParams: true }).post("/", summarizeRoster));
app.use("/annotateThreshold", express.Router({ mergeParams: true }).post("/", annotateThreshold));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", validateThreshold));
app.use("/mergeConfig", express.Router({ mergeParams: true }).post("/", mergeConfig));
app.use("/collectStatement", express.Router({ mergeParams: true }).post("/", collectStatement));
app.use("/rotateRecord", express.Router({ mergeParams: true }).post("/", rotateRecord));

app.listen(3000, "0.0.0.0");
