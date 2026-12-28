import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { editDocument } from "./document_edit";
import { annotateHeader } from "./annotate_header";
import { exportRoster } from "./export_roster";
import { mergePolicy } from "./merge_policy";
import { fetchThreshold } from "./fetch_threshold";
import { formatDigest } from "./format_digest";
import { normalizeLedger } from "./normalize_ledger";
import { archiveLedger } from "./archive_ledger";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/editDocument", editDocument);
app.post("/annotateHeader", annotateHeader);
app.post("/exportRoster", exportRoster);
app.post("/mergePolicy", mergePolicy);
app.post("/fetchThreshold", fetchThreshold);
app.post("/formatDigest", formatDigest);
app.post("/normalizeLedger", normalizeLedger);
app.post("/archiveLedger", archiveLedger);

app.listen(3000, "0.0.0.0");
