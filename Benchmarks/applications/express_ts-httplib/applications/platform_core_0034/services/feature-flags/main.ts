import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { evaluateFlag } from "./flag_evaluate";
import { compactFlag } from "./compact_flag";
import { annotateBatch } from "./annotate_batch";
import { verifyPolicy } from "./verify_policy";
import { verifyProfile } from "./verify_profile";
import { mergeDigest } from "./merge_digest";
import { rotateBundle } from "./rotate_bundle";
import { compactTenant } from "./compact_tenant";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/evaluateFlag").post(evaluateFlag);
app.route("/compactFlag").post(compactFlag);
app.route("/annotateBatch").post(annotateBatch);
app.route("/verifyPolicy").post(verifyPolicy);
app.route("/verifyProfile").post(verifyProfile);
app.route("/mergeDigest").post(mergeDigest);
app.route("/rotateBundle").post(rotateBundle);
app.route("/compactTenant").post(compactTenant);

app.listen(3000, "0.0.0.0");
