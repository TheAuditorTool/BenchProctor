import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { postComment } from "./comment_post";
import { archiveConfig } from "./archive_config";
import { rotateDocument } from "./rotate_document";
import { buildWindow } from "./build_window";
import { pruneManifest } from "./prune_manifest";
import { reconcileReceipt } from "./reconcile_receipt";
import { normalizeRecord } from "./normalize_record";
import { formatWorkspace } from "./format_workspace";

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
app.route("/postComment").post(postComment);
app.route("/archiveConfig").post(archiveConfig);
app.route("/rotateDocument").post(rotateDocument);
app.route("/buildWindow").post(buildWindow);
app.route("/pruneManifest").post(pruneManifest);
app.route("/reconcileReceipt").post(reconcileReceipt);
app.route("/normalizeRecord").post(normalizeRecord);
app.route("/formatWorkspace").post(formatWorkspace);

app.listen(3000, "0.0.0.0");
