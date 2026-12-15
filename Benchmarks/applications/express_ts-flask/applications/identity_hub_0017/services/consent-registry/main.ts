import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { recordConsent } from "./consent_record";
import { reconcileConsent } from "./reconcile_consent";
import { annotateConsent } from "./annotate_consent";
import { archiveWindow } from "./archive_window";
import { auditConfig } from "./audit_config";
import { enrichPolicy } from "./enrich_policy";
import { formatProfile } from "./format_profile";
import { formatReport } from "./format_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/recordConsent").post(recordConsent);
app.route("/reconcileConsent").post(reconcileConsent);
app.route("/annotateConsent").post(annotateConsent);
app.route("/archiveWindow").post(archiveWindow);
app.route("/auditConfig").post(auditConfig);
app.route("/enrichPolicy").post(enrichPolicy);
app.route("/formatProfile").post(formatProfile);
app.route("/formatReport").post(formatReport);

app.listen(3000, "0.0.0.0");
