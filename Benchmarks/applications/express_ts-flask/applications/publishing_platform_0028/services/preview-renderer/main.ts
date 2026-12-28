import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { renderPreview } from "./preview_render";
import { publishBatch } from "./publish_batch";
import { verifyReceipt } from "./verify_receipt";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { archiveConfig } from "./archive_config";
import { publishConfig } from "./publish_config";
import { validateDigest } from "./validate_digest";
import { annotateLedger } from "./annotate_ledger";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/renderPreview", express.Router({ mergeParams: true }).post("/", renderPreview));
app.use("/publishBatch", express.Router({ mergeParams: true }).post("/", publishBatch));
app.use("/verifyReceipt", express.Router({ mergeParams: true }).post("/", verifyReceipt));
app.use("/rotateCheckpoint", express.Router({ mergeParams: true }).post("/", rotateCheckpoint));
app.use("/archiveConfig", express.Router({ mergeParams: true }).post("/", archiveConfig));
app.use("/publishConfig", express.Router({ mergeParams: true }).post("/", publishConfig));
app.use("/validateDigest", express.Router({ mergeParams: true }).post("/", validateDigest));
app.use("/annotateLedger", express.Router({ mergeParams: true }).post("/", annotateLedger));

app.listen(3000, "0.0.0.0");
