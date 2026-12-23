import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { applyRedaction } from "./redaction_apply";
import { verifyManifest } from "./verify_manifest";
import { pruneRedaction } from "./prune_redaction";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { resolveThreshold } from "./resolve_threshold";
import { exportPolicy } from "./export_policy";
import { fetchDigest } from "./fetch_digest";
import { rotateThreshold } from "./rotate_threshold";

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
const ROUTES = [
  { path: "/applyRedaction", handler: applyRedaction },
  { path: "/verifyManifest/:id", handler: verifyManifest },
  { path: "/pruneRedaction", handler: pruneRedaction },
  { path: "/rotateCheckpoint", handler: rotateCheckpoint },
  { path: "/resolveThreshold", handler: resolveThreshold },
  { path: "/exportPolicy", handler: exportPolicy },
  { path: "/fetchDigest", handler: fetchDigest },
  { path: "/rotateThreshold", handler: rotateThreshold },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
