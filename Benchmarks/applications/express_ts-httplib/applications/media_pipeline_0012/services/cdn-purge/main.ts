import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { purgeCdn } from "./cdn_purge";
import { enrichProfile } from "./enrich_profile";
import { auditBundle } from "./audit_bundle";
import { resolveDigest } from "./resolve_digest";
import { fetchHeader } from "./fetch_header";
import { fetchCaption } from "./fetch_caption";
import { publishAsset } from "./publish_asset";
import { compactRoster } from "./compact_roster";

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
app.use("/purgeCdn", express.Router({ mergeParams: true }).post("/", purgeCdn));
app.use("/enrichProfile", express.Router({ mergeParams: true }).post("/", enrichProfile));
app.use("/auditBundle", express.Router({ mergeParams: true }).post("/", auditBundle));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", resolveDigest));
app.use("/fetchHeader", express.Router({ mergeParams: true }).post("/", fetchHeader));
app.use("/fetchCaption", express.Router({ mergeParams: true }).post("/", fetchCaption));
app.use("/publishAsset", express.Router({ mergeParams: true }).post("/", publishAsset));
app.use("/compactRoster", express.Router({ mergeParams: true }).post("/", compactRoster));

app.listen(3000, "0.0.0.0");
