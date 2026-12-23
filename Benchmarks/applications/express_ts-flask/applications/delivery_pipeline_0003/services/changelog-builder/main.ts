import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { buildChangelog } from "./changelog_build";
import { fetchReceipt } from "./fetch_receipt";
import { pruneRecord } from "./prune_record";
import { summarizeHeader } from "./summarize_header";
import { reconcileReceipt } from "./reconcile_receipt";
import { validateBatch } from "./validate_batch";
import { publishCanary } from "./publish_canary";
import { auditIndex } from "./audit_index";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/buildChangelog", handler: buildChangelog },
  { path: "/fetchReceipt", handler: fetchReceipt },
  { path: "/pruneRecord", handler: pruneRecord },
  { path: "/summarizeHeader", handler: summarizeHeader },
  { path: "/reconcileReceipt", handler: reconcileReceipt },
  { path: "/validateBatch", handler: validateBatch },
  { path: "/publishCanary", handler: publishCanary },
  { path: "/auditIndex", handler: auditIndex },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
