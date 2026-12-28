import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { updateCart } from "./cart_update";
import { mergeHeader } from "./merge_header";
import { validateManifest } from "./validate_manifest";
import { formatDigest } from "./format_digest";
import { rotateRecord } from "./rotate_record";
import { annotatePolicy } from "./annotate_policy";
import { formatLedger } from "./format_ledger";
import { enrichOrder } from "./enrich_order";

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
app.use("/updateCart", express.Router({ mergeParams: true }).post("/", updateCart));
app.use("/mergeHeader", express.Router({ mergeParams: true }).post("/", mergeHeader));
app.use("/validateManifest", express.Router({ mergeParams: true }).post("/", validateManifest));
app.use("/formatDigest", express.Router({ mergeParams: true }).post("/", formatDigest));
app.use("/rotateRecord", express.Router({ mergeParams: true }).post("/", rotateRecord));
app.use("/annotatePolicy/:id", express.Router({ mergeParams: true }).post("/", annotatePolicy));
app.use("/formatLedger", express.Router({ mergeParams: true }).post("/", formatLedger));
app.use("/enrichOrder", express.Router({ mergeParams: true }).post("/", enrichOrder));

app.listen(3000, "0.0.0.0");
