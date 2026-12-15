import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { indexMetadata } from "./metadata_index";
import { auditRecord } from "./audit_record";
import { verifyStream } from "./verify_stream";
import { verifyThreshold } from "./verify_threshold";
import { compactReport } from "./compact_report";
import { loadSchedule } from "./load_schedule";
import { reconcileBundle } from "./reconcile_bundle";
import { rotateLedger } from "./rotate_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/indexMetadata").post(indexMetadata);
app.route("/auditRecord").post(auditRecord);
app.route("/verifyStream").post(verifyStream);
app.route("/verifyThreshold").post(verifyThreshold);
app.route("/compactReport").post(compactReport);
app.route("/loadSchedule").post(loadSchedule);
app.route("/reconcileBundle").post(reconcileBundle);
app.route("/rotateLedger/:id").post(rotateLedger);

app.listen(3000, "0.0.0.0");
