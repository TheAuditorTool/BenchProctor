import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { enqueueTranscode } from "./transcode_job";
import { resolveCaption } from "./resolve_caption";
import { compactRoster } from "./compact_roster";
import { exportHeader } from "./export_header";
import { enrichCaption } from "./enrich_caption";
import { rotateSnapshot } from "./rotate_snapshot";
import { exportRendition } from "./export_rendition";
import { normalizeAsset } from "./normalize_asset";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/enqueueTranscode").post(route(enqueueTranscode));
app.route("/resolveCaption/:id").post(route(resolveCaption));
app.route("/compactRoster").post(route(compactRoster));
app.route("/exportHeader").post(route(exportHeader));
app.route("/enrichCaption").post(route(enrichCaption));
app.route("/rotateSnapshot").post(route(rotateSnapshot));
app.route("/exportRendition").post(route(exportRendition));
app.route("/normalizeAsset").post(route(normalizeAsset));

app.listen(3000, "0.0.0.0");
