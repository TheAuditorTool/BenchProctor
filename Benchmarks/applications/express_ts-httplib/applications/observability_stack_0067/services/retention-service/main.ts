import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { sweepRetention } from "./retention_sweep";
import { auditIndex } from "./audit_index";
import { loadAlert } from "./load_alert";
import { mergeDigest } from "./merge_digest";
import { normalizeIndex } from "./normalize_index";
import { verifySummary } from "./verify_summary";
import { formatSnapshot } from "./format_snapshot";
import { verifyRecord } from "./verify_record";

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
app.use("/sweepRetention", express.Router({ mergeParams: true }).post("/", sweepRetention));
app.use("/auditIndex", express.Router({ mergeParams: true }).post("/", auditIndex));
app.use("/loadAlert", express.Router({ mergeParams: true }).post("/", loadAlert));
app.use("/mergeDigest", express.Router({ mergeParams: true }).post("/", mergeDigest));
app.use("/normalizeIndex", express.Router({ mergeParams: true }).post("/", normalizeIndex));
app.use("/verifySummary", express.Router({ mergeParams: true }).post("/", verifySummary));
app.use("/formatSnapshot", express.Router({ mergeParams: true }).post("/", formatSnapshot));
app.use("/verifyRecord", express.Router({ mergeParams: true }).post("/", verifyRecord));

app.listen(3000, "0.0.0.0");
