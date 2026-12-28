import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { verifyMfa } from "./mfa_verify";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { buildRoster } from "./build_roster";
import { formatProfile } from "./format_profile";
import { resolveManifest } from "./resolve_manifest";
import { buildIndex } from "./build_index";
import { reconcileProfile } from "./reconcile_profile";
import { exportThreshold } from "./export_threshold";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/verifyMfa").post(verifyMfa);
app.route("/normalizeCheckpoint").post(normalizeCheckpoint);
app.route("/buildRoster").post(buildRoster);
app.route("/formatProfile").post(formatProfile);
app.route("/resolveManifest").post(resolveManifest);
app.route("/buildIndex").post(buildIndex);
app.route("/reconcileProfile").post(reconcileProfile);
app.route("/exportThreshold").post(exportThreshold);

app.listen(3000, "0.0.0.0");
