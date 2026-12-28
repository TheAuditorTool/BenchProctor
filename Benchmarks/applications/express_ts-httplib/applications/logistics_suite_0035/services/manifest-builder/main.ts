import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/buildManifest/:id", express.Router({ mergeParams: true }).post("/", route(buildManifest)));
app.use("/verifyRoster/:id", express.Router({ mergeParams: true }).post("/", route(verifyRoster)));
app.use("/reconcileManifest", express.Router({ mergeParams: true }).post("/", route(reconcileManifest)));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", route(pruneProfile)));
app.use("/reconcileShipment/:id", express.Router({ mergeParams: true }).post("/", route(reconcileShipment)));
app.use("/archiveLedger/:id", express.Router({ mergeParams: true }).post("/", route(archiveLedger)));
app.use("/reconcileProfile", express.Router({ mergeParams: true }).post("/", route(reconcileProfile)));
app.use("/auditPolicy", express.Router({ mergeParams: true }).post("/", route(auditPolicy)));

app.listen(3000, "0.0.0.0");
