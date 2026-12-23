import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { manageSubscription } from "./subscription_manage";
import { normalizeReceipt } from "./normalize_receipt";
import { reconcileSubscription } from "./reconcile_subscription";
import { fetchSubscription } from "./fetch_subscription";
import { summarizeSnapshot } from "./summarize_snapshot";
import { enrichHeader } from "./enrich_header";
import { mergeBundle } from "./merge_bundle";
import { mergeMessage } from "./merge_message";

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
app.route("/manageSubscription").post(manageSubscription);
app.route("/normalizeReceipt").post(normalizeReceipt);
app.route("/reconcileSubscription").post(reconcileSubscription);
app.route("/fetchSubscription").post(fetchSubscription);
app.route("/summarizeSnapshot").post(summarizeSnapshot);
app.route("/enrichHeader").post(enrichHeader);
app.route("/mergeBundle/:id").post(mergeBundle);
app.route("/mergeMessage").post(mergeMessage);

app.listen(3000, "0.0.0.0");
