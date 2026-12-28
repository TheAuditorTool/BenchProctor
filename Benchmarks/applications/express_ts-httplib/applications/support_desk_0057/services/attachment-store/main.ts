import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { storeAttachment } from "./attachment_store";
import { auditSnapshot } from "./audit_snapshot";
import { auditMacro } from "./audit_macro";
import { resolveIndex } from "./resolve_index";
import { verifyEscalation } from "./verify_escalation";
import { collectLedger } from "./collect_ledger";
import { reconcileReceipt } from "./reconcile_receipt";
import { resolveRoster } from "./resolve_roster";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/storeAttachment", handler: storeAttachment },
  { path: "/auditSnapshot", handler: auditSnapshot },
  { path: "/auditMacro", handler: auditMacro },
  { path: "/resolveIndex", handler: resolveIndex },
  { path: "/verifyEscalation", handler: verifyEscalation },
  { path: "/collectLedger", handler: collectLedger },
  { path: "/reconcileReceipt", handler: reconcileReceipt },
  { path: "/resolveRoster", handler: resolveRoster },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
