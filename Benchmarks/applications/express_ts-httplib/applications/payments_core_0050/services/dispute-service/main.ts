import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { openDispute } from "./dispute_open";
import { rotateHeader } from "./rotate_header";
import { formatProfile } from "./format_profile";
import { loadManifest } from "./load_manifest";
import { enrichWallet } from "./enrich_wallet";
import { enrichThreshold } from "./enrich_threshold";
import { resolveReceipt } from "./resolve_receipt";
import { rotateThreshold } from "./rotate_threshold";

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
app.use("/openDispute", express.Router({ mergeParams: true }).post("/", openDispute));
app.use("/rotateHeader", express.Router({ mergeParams: true }).post("/", rotateHeader));
app.use("/formatProfile", express.Router({ mergeParams: true }).post("/", formatProfile));
app.use("/loadManifest", express.Router({ mergeParams: true }).post("/", loadManifest));
app.use("/enrichWallet", express.Router({ mergeParams: true }).post("/", enrichWallet));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", enrichThreshold));
app.use("/resolveReceipt", express.Router({ mergeParams: true }).post("/", resolveReceipt));
app.use("/rotateThreshold", express.Router({ mergeParams: true }).post("/", rotateThreshold));

app.listen(3000, "0.0.0.0");
