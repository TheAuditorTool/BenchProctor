import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { registerMandate } from "./mandate_register";
import { rotateBundle } from "./rotate_bundle";
import { fetchSchedule } from "./fetch_schedule";
import { collectPolicy } from "./collect_policy";
import { normalizeRecord } from "./normalize_record";
import { formatReport } from "./format_report";
import { exportLedger } from "./export_ledger";
import { loadManifest } from "./load_manifest";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/registerMandate", express.Router({ mergeParams: true }).post("/", registerMandate));
app.use("/rotateBundle", express.Router({ mergeParams: true }).post("/", rotateBundle));
app.use("/fetchSchedule", express.Router({ mergeParams: true }).post("/", fetchSchedule));
app.use("/collectPolicy", express.Router({ mergeParams: true }).post("/", collectPolicy));
app.use("/normalizeRecord", express.Router({ mergeParams: true }).post("/", normalizeRecord));
app.use("/formatReport", express.Router({ mergeParams: true }).post("/", formatReport));
app.use("/exportLedger", express.Router({ mergeParams: true }).post("/", exportLedger));
app.use("/loadManifest", express.Router({ mergeParams: true }).post("/", loadManifest));

app.listen(3000, "0.0.0.0");
