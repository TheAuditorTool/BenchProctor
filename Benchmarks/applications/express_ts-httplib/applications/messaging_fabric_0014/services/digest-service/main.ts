import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { rollDigest } from "./digest_roll";
import { publishThreshold } from "./publish_threshold";
import { buildManifest } from "./build_manifest";
import { reconcileSubscription } from "./reconcile_subscription";
import { auditIndex } from "./audit_index";
import { resolveSchedule } from "./resolve_schedule";
import { loadLedger } from "./load_ledger";
import { buildDelivery } from "./build_delivery";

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
app.post("/rollDigest", route(rollDigest));
app.post("/publishThreshold", route(publishThreshold));
app.post("/buildManifest", route(buildManifest));
app.post("/reconcileSubscription", route(reconcileSubscription));
app.post("/auditIndex", route(auditIndex));
app.post("/resolveSchedule", route(resolveSchedule));
app.post("/loadLedger", route(loadLedger));
app.post("/buildDelivery/:id", route(buildDelivery));

app.listen(3000, "0.0.0.0");
