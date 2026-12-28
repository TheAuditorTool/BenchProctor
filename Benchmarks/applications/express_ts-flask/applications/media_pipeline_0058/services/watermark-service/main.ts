import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { applyWatermark } from "./watermark_apply";
import { buildRendition } from "./build_rendition";
import { fetchRendition } from "./fetch_rendition";
import { publishSnapshot } from "./publish_snapshot";
import { buildSchedule } from "./build_schedule";
import { enrichIndex } from "./enrich_index";
import { loadThreshold } from "./load_threshold";
import { mergeSchedule } from "./merge_schedule";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/applyWatermark").post(applyWatermark);
app.route("/buildRendition").post(buildRendition);
app.route("/fetchRendition").post(fetchRendition);
app.route("/publishSnapshot").post(publishSnapshot);
app.route("/buildSchedule").post(buildSchedule);
app.route("/enrichIndex").post(enrichIndex);
app.route("/loadThreshold").post(loadThreshold);
app.route("/mergeSchedule").post(mergeSchedule);

app.listen(3000, "0.0.0.0");
