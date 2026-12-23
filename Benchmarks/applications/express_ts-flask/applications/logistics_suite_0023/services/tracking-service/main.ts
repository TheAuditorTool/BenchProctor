import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { pollTracking } from "./tracking_poll";
import { normalizeLedger } from "./normalize_ledger";
import { resolveManifest } from "./resolve_manifest";
import { renderThreshold } from "./render_threshold";
import { pruneBundle } from "./prune_bundle";
import { archiveSummary } from "./archive_summary";
import { resolveLedger } from "./resolve_ledger";
import { archivePolicy } from "./archive_policy";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/pollTracking", route(pollTracking));
app.post("/normalizeLedger", route(normalizeLedger));
app.post("/resolveManifest", route(resolveManifest));
app.post("/renderThreshold", route(renderThreshold));
app.post("/pruneBundle", route(pruneBundle));
app.post("/archiveSummary", route(archiveSummary));
app.post("/resolveLedger", route(resolveLedger));
app.post("/archivePolicy", route(archivePolicy));

app.listen(3000, "0.0.0.0");
