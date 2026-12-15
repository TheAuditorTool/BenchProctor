import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { startRecovery } from "./recovery_start";
import { renderConsent } from "./render_consent";
import { mergeConfig } from "./merge_config";
import { formatWindow } from "./format_window";
import { renderHeader } from "./render_header";
import { auditProfile } from "./audit_profile";
import { publishReceipt } from "./publish_receipt";
import { prunePolicy } from "./prune_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/startRecovery/:id").post(startRecovery);
app.route("/renderConsent").post(renderConsent);
app.route("/mergeConfig").post(mergeConfig);
app.route("/formatWindow").post(formatWindow);
app.route("/renderHeader").post(renderHeader);
app.route("/auditProfile").post(auditProfile);
app.route("/publishReceipt/:id").post(publishReceipt);
app.route("/prunePolicy").post(prunePolicy);

app.listen(3000, "0.0.0.0");
