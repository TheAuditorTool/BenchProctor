import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { provisionTenant } from "./tenant_provision";
import { annotateRoster } from "./annotate_roster";
import { archiveLedger } from "./archive_ledger";
import { compactDigest } from "./compact_digest";
import { enrichThreshold } from "./enrich_threshold";
import { mergeSummary } from "./merge_summary";
import { auditIndex } from "./audit_index";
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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/provisionTenant", provisionTenant);
app.post("/annotateRoster", annotateRoster);
app.post("/archiveLedger", archiveLedger);
app.post("/compactDigest/:id", compactDigest);
app.post("/enrichThreshold", enrichThreshold);
app.post("/mergeSummary", mergeSummary);
app.post("/auditIndex", auditIndex);
app.post("/verifyRecord", verifyRecord);

app.listen(3000, "0.0.0.0");
