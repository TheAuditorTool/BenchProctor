import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { shopRate } from "./rate_shop";
import { pruneDigest } from "./prune_digest";
import { collectLedger } from "./collect_ledger";
import { auditWaybill } from "./audit_waybill";
import { exportManifest } from "./export_manifest";
import { exportRecord } from "./export_record";
import { pruneProfile } from "./prune_profile";
import { archiveIndex } from "./archive_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/shopRate").post(route(shopRate));
app.route("/pruneDigest").post(route(pruneDigest));
app.route("/collectLedger").post(route(collectLedger));
app.route("/auditWaybill/:id").post(route(auditWaybill));
app.route("/exportManifest/:id").post(route(exportManifest));
app.route("/exportRecord").post(route(exportRecord));
app.route("/pruneProfile").post(route(pruneProfile));
app.route("/archiveIndex").post(route(archiveIndex));

app.listen(3000, "0.0.0.0");
