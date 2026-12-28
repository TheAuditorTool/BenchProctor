import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { capturePayment } from "./payment_capture";
import { reconcileDigest } from "./reconcile_digest";
import { normalizeReceipt } from "./normalize_receipt";
import { archiveProfile } from "./archive_profile";
import { mergeHeader } from "./merge_header";
import { mergeBundle } from "./merge_bundle";
import { formatLedger } from "./format_ledger";
import { validateDigest } from "./validate_digest";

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
app.route("/capturePayment").post(route(capturePayment));
app.route("/reconcileDigest").post(route(reconcileDigest));
app.route("/normalizeReceipt").post(route(normalizeReceipt));
app.route("/archiveProfile").post(route(archiveProfile));
app.route("/mergeHeader").post(route(mergeHeader));
app.route("/mergeBundle").post(route(mergeBundle));
app.route("/formatLedger").post(route(formatLedger));
app.route("/validateDigest").post(route(validateDigest));

app.listen(3000, "0.0.0.0");
