import express, { Request, Response } from "express";
import session from "express-session";

import { validateAddress } from "./address_validate";
import { resolveSchedule } from "./resolve_schedule";
import { reconcileSummary } from "./reconcile_summary";
import { resolveBatch } from "./resolve_batch";
import { resolveLedger } from "./resolve_ledger";
import { auditConfig } from "./audit_config";
import { resolveCarrier } from "./resolve_carrier";
import { mergeRoster } from "./merge_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/validateAddress").post(validateAddress);
app.route("/resolveSchedule").post(resolveSchedule);
app.route("/reconcileSummary").post(reconcileSummary);
app.route("/resolveBatch").post(resolveBatch);
app.route("/resolveLedger").post(resolveLedger);
app.route("/auditConfig").post(auditConfig);
app.route("/resolveCarrier").post(resolveCarrier);
app.route("/mergeRoster").post(mergeRoster);

app.listen(3000, "0.0.0.0");
