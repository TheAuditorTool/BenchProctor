import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { tagTaxonomy } from "./taxonomy_tag";
import { enrichLedger } from "./enrich_ledger";
import { formatSummary } from "./format_summary";
import { exportConfig } from "./export_config";
import { exportSnapshot } from "./export_snapshot";
import { buildReceipt } from "./build_receipt";
import { publishRoster } from "./publish_roster";
import { summarizeIndex } from "./summarize_index";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/tagTaxonomy", express.Router({ mergeParams: true }).post("/", tagTaxonomy));
app.use("/enrichLedger", express.Router({ mergeParams: true }).post("/", enrichLedger));
app.use("/formatSummary", express.Router({ mergeParams: true }).post("/", formatSummary));
app.use("/exportConfig", express.Router({ mergeParams: true }).post("/", exportConfig));
app.use("/exportSnapshot", express.Router({ mergeParams: true }).post("/", exportSnapshot));
app.use("/buildReceipt", express.Router({ mergeParams: true }).post("/", buildReceipt));
app.use("/publishRoster", express.Router({ mergeParams: true }).post("/", publishRoster));
app.use("/summarizeIndex", express.Router({ mergeParams: true }).post("/", summarizeIndex));

app.listen(3000, "0.0.0.0");
