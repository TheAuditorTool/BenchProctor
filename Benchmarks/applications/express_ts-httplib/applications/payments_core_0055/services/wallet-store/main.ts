import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { creditWallet } from "./wallet_credit";
import { mergeDispute } from "./merge_dispute";
import { fetchPayout } from "./fetch_payout";
import { publishCheckpoint } from "./publish_checkpoint";
import { normalizeManifest } from "./normalize_manifest";
import { mergePayout } from "./merge_payout";
import { renderDigest } from "./render_digest";
import { reconcileThreshold } from "./reconcile_threshold";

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
app.use("/creditWallet", express.Router({ mergeParams: true }).post("/", creditWallet));
app.use("/mergeDispute/:id", express.Router({ mergeParams: true }).post("/", mergeDispute));
app.use("/fetchPayout", express.Router({ mergeParams: true }).post("/", fetchPayout));
app.use("/publishCheckpoint", express.Router({ mergeParams: true }).post("/", publishCheckpoint));
app.use("/normalizeManifest", express.Router({ mergeParams: true }).post("/", normalizeManifest));
app.use("/mergePayout", express.Router({ mergeParams: true }).post("/", mergePayout));
app.use("/renderDigest", express.Router({ mergeParams: true }).post("/", renderDigest));
app.use("/reconcileThreshold", express.Router({ mergeParams: true }).post("/", reconcileThreshold));

app.listen(3000, "0.0.0.0");
