import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { cutRelease } from "./release_cut";
import { enrichRelease } from "./enrich_release";
import { verifyRoster } from "./verify_roster";
import { renderArtifact } from "./render_artifact";
import { buildManifest } from "./build_manifest";
import { renderReceipt } from "./render_receipt";
import { formatHeader } from "./format_header";
import { normalizePolicy } from "./normalize_policy";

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
const ROUTES = [
  { path: "/cutRelease", handler: cutRelease },
  { path: "/enrichRelease", handler: enrichRelease },
  { path: "/verifyRoster", handler: verifyRoster },
  { path: "/renderArtifact", handler: renderArtifact },
  { path: "/buildManifest", handler: buildManifest },
  { path: "/renderReceipt", handler: renderReceipt },
  { path: "/formatHeader", handler: formatHeader },
  { path: "/normalizePolicy", handler: normalizePolicy },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
