import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { sendDunningNotice } from "./dunning_notice";
import { publishDunning } from "./publish_dunning";
import { exportLedger } from "./export_ledger";
import { mergeBatch } from "./merge_batch";
import { enrichHeader } from "./enrich_header";
import { formatRecord } from "./format_record";
import { auditRecord } from "./audit_record";
import { summarizeRecord } from "./summarize_record";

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
app.use("/sendDunningNotice", express.Router({ mergeParams: true }).post("/", sendDunningNotice));
app.use("/publishDunning", express.Router({ mergeParams: true }).post("/", publishDunning));
app.use("/exportLedger", express.Router({ mergeParams: true }).post("/", exportLedger));
app.use("/mergeBatch", express.Router({ mergeParams: true }).post("/", mergeBatch));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", enrichHeader));
app.use("/formatRecord", express.Router({ mergeParams: true }).post("/", formatRecord));
app.use("/auditRecord", express.Router({ mergeParams: true }).post("/", auditRecord));
app.use("/summarizeRecord", express.Router({ mergeParams: true }).post("/", summarizeRecord));

app.listen(3000, "0.0.0.0");
