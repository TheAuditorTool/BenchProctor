import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { buildManifest } from "./manifest_build";
import { collectSnapshot } from "./collect_snapshot";
import { normalizeSnapshot } from "./normalize_snapshot";
import { exportLabel } from "./export_label";
import { normalizeWindow } from "./normalize_window";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { renderConfig } from "./render_config";
import { annotatePolicy } from "./annotate_policy";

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
app.route("/buildManifest").post(route(buildManifest));
app.route("/collectSnapshot").post(route(collectSnapshot));
app.route("/normalizeSnapshot").post(route(normalizeSnapshot));
app.route("/exportLabel").post(route(exportLabel));
app.route("/normalizeWindow").post(route(normalizeWindow));
app.route("/enrichCheckpoint").post(route(enrichCheckpoint));
app.route("/renderConfig").post(route(renderConfig));
app.route("/annotatePolicy").post(route(annotatePolicy));

app.listen(3000, "0.0.0.0");
