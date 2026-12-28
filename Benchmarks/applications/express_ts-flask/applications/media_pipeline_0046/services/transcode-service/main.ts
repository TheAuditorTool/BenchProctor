import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { enqueueTranscode } from "./transcode_job";
import { resolveReceipt } from "./resolve_receipt";
import { publishBatch } from "./publish_batch";
import { validateCaption } from "./validate_caption";
import { annotateManifest } from "./annotate_manifest";
import { validateAsset } from "./validate_asset";
import { compactConfig } from "./compact_config";
import { collectManifest } from "./collect_manifest";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/enqueueTranscode").post(route(enqueueTranscode));
app.route("/resolveReceipt").post(route(resolveReceipt));
app.route("/publishBatch").post(route(publishBatch));
app.route("/validateCaption").post(route(validateCaption));
app.route("/annotateManifest").post(route(annotateManifest));
app.route("/validateAsset").post(route(validateAsset));
app.route("/compactConfig").post(route(compactConfig));
app.route("/collectManifest/:id").post(route(collectManifest));

app.listen(3000, "0.0.0.0");
