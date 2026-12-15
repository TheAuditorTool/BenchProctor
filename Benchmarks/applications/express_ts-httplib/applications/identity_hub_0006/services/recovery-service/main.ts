import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/startRecovery").post(route(startRecovery));
app.route("/renderConsent").post(route(renderConsent));
app.route("/mergeConfig").post(route(mergeConfig));
app.route("/formatWindow").post(route(formatWindow));
app.route("/renderHeader").post(route(renderHeader));
app.route("/auditProfile").post(route(auditProfile));
app.route("/publishReceipt").post(route(publishReceipt));
app.route("/prunePolicy").post(route(prunePolicy));

app.listen(3000, "0.0.0.0");
