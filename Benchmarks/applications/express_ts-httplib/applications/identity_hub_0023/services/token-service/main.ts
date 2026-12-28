import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { mintToken } from "./token_mint";
import { annotatePolicy } from "./annotate_policy";
import { resolveSummary } from "./resolve_summary";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { auditDigest } from "./audit_digest";
import { loadDigest } from "./load_digest";
import { buildSummary } from "./build_summary";
import { exportCheckpoint } from "./export_checkpoint";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/mintToken", express.Router({ mergeParams: true }).post("/", mintToken));
app.use("/annotatePolicy", express.Router({ mergeParams: true }).post("/", annotatePolicy));
app.use("/resolveSummary", express.Router({ mergeParams: true }).post("/", resolveSummary));
app.use("/enrichCheckpoint", express.Router({ mergeParams: true }).post("/", enrichCheckpoint));
app.use("/auditDigest", express.Router({ mergeParams: true }).post("/", auditDigest));
app.use("/loadDigest", express.Router({ mergeParams: true }).post("/", loadDigest));
app.use("/buildSummary", express.Router({ mergeParams: true }).post("/", buildSummary));
app.use("/exportCheckpoint", express.Router({ mergeParams: true }).post("/", exportCheckpoint));

app.listen(3000, "0.0.0.0");
