import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/pollTracking", express.Router({ mergeParams: true }).post("/", route(pollTracking)));
app.use("/normalizeLedger", express.Router({ mergeParams: true }).post("/", route(normalizeLedger)));
app.use("/resolveManifest", express.Router({ mergeParams: true }).post("/", route(resolveManifest)));
app.use("/renderThreshold", express.Router({ mergeParams: true }).post("/", route(renderThreshold)));
app.use("/pruneBundle", express.Router({ mergeParams: true }).post("/", route(pruneBundle)));
app.use("/archiveSummary", express.Router({ mergeParams: true }).post("/", route(archiveSummary)));
app.use("/resolveLedger", express.Router({ mergeParams: true }).post("/", route(resolveLedger)));
app.use("/archivePolicy", express.Router({ mergeParams: true }).post("/", route(archivePolicy)));

app.listen(3000, "0.0.0.0");
