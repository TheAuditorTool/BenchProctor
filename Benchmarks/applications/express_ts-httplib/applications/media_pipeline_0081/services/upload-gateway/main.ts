import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { uploadAsset } from "./asset_upload";
import { reconcileRecord } from "./reconcile_record";
import { reconcileStream } from "./reconcile_stream";
import { rotateSnapshot } from "./rotate_snapshot";
import { renderWindow } from "./render_window";
import { pruneCheckpoint } from "./prune_checkpoint";
import { formatManifest } from "./format_manifest";
import { annotateIndex } from "./annotate_index";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/uploadAsset").post(route(uploadAsset));
app.route("/reconcileRecord").post(route(reconcileRecord));
app.route("/reconcileStream").post(route(reconcileStream));
app.route("/rotateSnapshot").post(route(rotateSnapshot));
app.route("/renderWindow").post(route(renderWindow));
app.route("/pruneCheckpoint").post(route(pruneCheckpoint));
app.route("/formatManifest").post(route(formatManifest));
app.route("/annotateIndex").post(route(annotateIndex));

app.listen(3000, "0.0.0.0");
