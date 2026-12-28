import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { enforceQuota } from "./quota_enforce";
import { validateReceipt } from "./validate_receipt";
import { archiveManifest } from "./archive_manifest";
import { compactSummary } from "./compact_summary";
import { renderQuota } from "./render_quota";
import { verifyBundle } from "./verify_bundle";
import { validateQuota } from "./validate_quota";
import { collectRecord } from "./collect_record";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/enforceQuota").post(route(enforceQuota));
app.route("/validateReceipt").post(route(validateReceipt));
app.route("/archiveManifest").post(route(archiveManifest));
app.route("/compactSummary").post(route(compactSummary));
app.route("/renderQuota").post(route(renderQuota));
app.route("/verifyBundle").post(route(verifyBundle));
app.route("/validateQuota").post(route(validateQuota));
app.route("/collectRecord").post(route(collectRecord));

app.listen(3000, "0.0.0.0");
