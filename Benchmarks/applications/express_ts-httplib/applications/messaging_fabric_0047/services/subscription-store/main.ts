import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { manageSubscription } from "./subscription_manage";
import { normalizeReceipt } from "./normalize_receipt";
import { reconcileSubscription } from "./reconcile_subscription";
import { enrichDelivery } from "./enrich_delivery";
import { buildBundle } from "./build_bundle";
import { verifyDigest } from "./verify_digest";
import { summarizeDigest } from "./summarize_digest";
import { compactProfile } from "./compact_profile";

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
app.post("/manageSubscription", manageSubscription);
app.post("/normalizeReceipt", normalizeReceipt);
app.post("/reconcileSubscription", reconcileSubscription);
app.post("/enrichDelivery", enrichDelivery);
app.post("/buildBundle", buildBundle);
app.post("/verifyDigest", verifyDigest);
app.post("/summarizeDigest", summarizeDigest);
app.post("/compactProfile", compactProfile);

app.listen(3000, "0.0.0.0");
