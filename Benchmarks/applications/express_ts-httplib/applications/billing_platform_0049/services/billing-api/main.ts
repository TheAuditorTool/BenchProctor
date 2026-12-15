import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { submitInvoice } from "./invoice_intake";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { validateSnapshot } from "./validate_snapshot";
import { formatWindow } from "./format_window";
import { auditSchedule } from "./audit_schedule";
import { auditSnapshot } from "./audit_snapshot";
import { collectBatch } from "./collect_batch";
import { rotateManifest } from "./rotate_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/submitInvoice", express.Router({ mergeParams: true }).post("/", route(submitInvoice)));
app.use("/reconcileCheckpoint", express.Router({ mergeParams: true }).post("/", route(reconcileCheckpoint)));
app.use("/validateSnapshot", express.Router({ mergeParams: true }).post("/", route(validateSnapshot)));
app.use("/formatWindow", express.Router({ mergeParams: true }).post("/", route(formatWindow)));
app.use("/auditSchedule", express.Router({ mergeParams: true }).post("/", route(auditSchedule)));
app.use("/auditSnapshot", express.Router({ mergeParams: true }).post("/", route(auditSnapshot)));
app.use("/collectBatch", express.Router({ mergeParams: true }).post("/", route(collectBatch)));
app.use("/rotateManifest", express.Router({ mergeParams: true }).post("/", route(rotateManifest)));

app.listen(3000, "0.0.0.0");
