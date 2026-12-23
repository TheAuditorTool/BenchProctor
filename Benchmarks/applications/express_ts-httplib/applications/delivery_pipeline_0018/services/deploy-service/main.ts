import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { runDeploy } from "./deploy_run";
import { reconcileReceipt } from "./reconcile_receipt";
import { auditLedger } from "./audit_ledger";
import { compactManifest } from "./compact_manifest";
import { mergeDigest } from "./merge_digest";
import { resolveSnapshot } from "./resolve_snapshot";
import { collectArtifact } from "./collect_artifact";
import { exportWindow } from "./export_window";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runDeploy", handler: runDeploy },
  { path: "/reconcileReceipt", handler: reconcileReceipt },
  { path: "/auditLedger", handler: auditLedger },
  { path: "/compactManifest", handler: compactManifest },
  { path: "/mergeDigest/:id", handler: mergeDigest },
  { path: "/resolveSnapshot", handler: resolveSnapshot },
  { path: "/collectArtifact", handler: collectArtifact },
  { path: "/exportWindow", handler: exportWindow },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
