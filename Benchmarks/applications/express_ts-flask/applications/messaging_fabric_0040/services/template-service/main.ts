import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { composeTemplate } from "./template_compose";
import { validateManifest } from "./validate_manifest";
import { collectReceipt } from "./collect_receipt";
import { archiveCheckpoint } from "./archive_checkpoint";
import { verifySnapshot } from "./verify_snapshot";
import { publishReport } from "./publish_report";
import { collectCheckpoint } from "./collect_checkpoint";
import { collectHeader } from "./collect_header";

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
app.use("/composeTemplate", express.Router({ mergeParams: true }).post("/", composeTemplate));
app.use("/validateManifest", express.Router({ mergeParams: true }).post("/", validateManifest));
app.use("/collectReceipt", express.Router({ mergeParams: true }).post("/", collectReceipt));
app.use("/archiveCheckpoint", express.Router({ mergeParams: true }).post("/", archiveCheckpoint));
app.use("/verifySnapshot", express.Router({ mergeParams: true }).post("/", verifySnapshot));
app.use("/publishReport", express.Router({ mergeParams: true }).post("/", publishReport));
app.use("/collectCheckpoint", express.Router({ mergeParams: true }).post("/", collectCheckpoint));
app.use("/collectHeader", express.Router({ mergeParams: true }).post("/", collectHeader));

app.listen(3000, "0.0.0.0");
