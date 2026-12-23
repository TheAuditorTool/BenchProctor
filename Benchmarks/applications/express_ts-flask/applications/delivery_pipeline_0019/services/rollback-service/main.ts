import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { triggerRollback } from "./rollback_trigger";
import { buildRoster } from "./build_roster";
import { rotateBundle } from "./rotate_bundle";
import { archiveArtifact } from "./archive_artifact";
import { exportRoster } from "./export_roster";
import { validateReceipt } from "./validate_receipt";
import { resolveDigest } from "./resolve_digest";
import { formatThreshold } from "./format_threshold";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/triggerRollback", handler: triggerRollback },
  { path: "/buildRoster", handler: buildRoster },
  { path: "/rotateBundle", handler: rotateBundle },
  { path: "/archiveArtifact", handler: archiveArtifact },
  { path: "/exportRoster", handler: exportRoster },
  { path: "/validateReceipt", handler: validateReceipt },
  { path: "/resolveDigest", handler: resolveDigest },
  { path: "/formatThreshold", handler: formatThreshold },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
