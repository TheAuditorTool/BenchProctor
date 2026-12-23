import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { capturePayment } from "./payment_capture";
import { renderCharge } from "./render_charge";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { verifyConfig } from "./verify_config";
import { validateProfile } from "./validate_profile";
import { normalizeBundle } from "./normalize_bundle";
import { enrichSummary } from "./enrich_summary";
import { verifyBundle } from "./verify_bundle";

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
app.route("/capturePayment").post(capturePayment);
app.route("/renderCharge").post(renderCharge);
app.route("/reconcileCheckpoint").post(reconcileCheckpoint);
app.route("/verifyConfig").post(verifyConfig);
app.route("/validateProfile").post(validateProfile);
app.route("/normalizeBundle").post(normalizeBundle);
app.route("/enrichSummary").post(enrichSummary);
app.route("/verifyBundle").post(verifyBundle);

app.listen(3000, "0.0.0.0");
