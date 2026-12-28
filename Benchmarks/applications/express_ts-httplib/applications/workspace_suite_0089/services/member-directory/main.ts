import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { inviteMember } from "./member_invite";
import { publishReceipt } from "./publish_receipt";
import { enrichBatch } from "./enrich_batch";
import { auditReport } from "./audit_report";
import { auditBundle } from "./audit_bundle";
import { buildManifest } from "./build_manifest";
import { rotateSummary } from "./rotate_summary";
import { formatBundle } from "./format_bundle";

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
app.use("/inviteMember", express.Router({ mergeParams: true }).post("/", inviteMember));
app.use("/publishReceipt", express.Router({ mergeParams: true }).post("/", publishReceipt));
app.use("/enrichBatch", express.Router({ mergeParams: true }).post("/", enrichBatch));
app.use("/auditReport", express.Router({ mergeParams: true }).post("/", auditReport));
app.use("/auditBundle", express.Router({ mergeParams: true }).post("/", auditBundle));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", buildManifest));
app.use("/rotateSummary", express.Router({ mergeParams: true }).post("/", rotateSummary));
app.use("/formatBundle", express.Router({ mergeParams: true }).post("/", formatBundle));

app.listen(3000, "0.0.0.0");
