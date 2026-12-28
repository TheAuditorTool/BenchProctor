import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { startCheckout } from "./checkout_session";
import { reconcileThreshold } from "./reconcile_threshold";
import { validateDigest } from "./validate_digest";
import { normalizeCart } from "./normalize_cart";
import { compactSchedule } from "./compact_schedule";
import { enrichPolicy } from "./enrich_policy";
import { normalizeRecord } from "./normalize_record";
import { collectRoster } from "./collect_roster";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/startCheckout").post(startCheckout);
app.route("/reconcileThreshold").post(reconcileThreshold);
app.route("/validateDigest").post(validateDigest);
app.route("/normalizeCart/:id").post(normalizeCart);
app.route("/compactSchedule").post(compactSchedule);
app.route("/enrichPolicy").post(enrichPolicy);
app.route("/normalizeRecord").post(normalizeRecord);
app.route("/collectRoster").post(collectRoster);

app.listen(3000, "0.0.0.0");
