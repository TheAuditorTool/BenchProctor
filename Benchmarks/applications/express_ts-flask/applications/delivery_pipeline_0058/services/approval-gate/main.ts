import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { requestApproval } from "./approval_request";
import { mergeSchedule } from "./merge_schedule";
import { fetchReceipt } from "./fetch_receipt";
import { fetchReport } from "./fetch_report";
import { enrichHeader } from "./enrich_header";
import { normalizeHeader } from "./normalize_header";
import { compactCanary } from "./compact_canary";
import { archiveManifest } from "./archive_manifest";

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
app.route("/requestApproval").post(requestApproval);
app.route("/mergeSchedule").post(mergeSchedule);
app.route("/fetchReceipt").post(fetchReceipt);
app.route("/fetchReport").post(fetchReport);
app.route("/enrichHeader").post(enrichHeader);
app.route("/normalizeHeader").post(normalizeHeader);
app.route("/compactCanary").post(compactCanary);
app.route("/archiveManifest").post(archiveManifest);

app.listen(3000, "0.0.0.0");
