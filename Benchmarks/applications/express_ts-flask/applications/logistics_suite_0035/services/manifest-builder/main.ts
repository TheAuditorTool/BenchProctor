import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { buildManifest } from "./manifest_build";
import { verifyRoster } from "./verify_roster";
import { reconcileManifest } from "./reconcile_manifest";
import { pruneProfile } from "./prune_profile";
import { reconcileShipment } from "./reconcile_shipment";
import { archiveLedger } from "./archive_ledger";
import { reconcileProfile } from "./reconcile_profile";
import { auditPolicy } from "./audit_policy";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/buildManifest").post(buildManifest);
app.route("/verifyRoster").post(verifyRoster);
app.route("/reconcileManifest").post(reconcileManifest);
app.route("/pruneProfile").post(pruneProfile);
app.route("/reconcileShipment").post(reconcileShipment);
app.route("/archiveLedger").post(archiveLedger);
app.route("/reconcileProfile").post(reconcileProfile);
app.route("/auditPolicy").post(auditPolicy);

app.listen(3000, "0.0.0.0");
