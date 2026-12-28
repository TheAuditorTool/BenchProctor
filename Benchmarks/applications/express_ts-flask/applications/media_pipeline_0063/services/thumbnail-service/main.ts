import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { renderThumbnail } from "./thumbnail_render";
import { compactManifest } from "./compact_manifest";
import { pruneConfig } from "./prune_config";
import { summarizeManifest } from "./summarize_manifest";
import { buildCheckpoint } from "./build_checkpoint";
import { loadStream } from "./load_stream";
import { buildPolicy } from "./build_policy";
import { enrichCaption } from "./enrich_caption";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/renderThumbnail", renderThumbnail);
app.post("/compactManifest", compactManifest);
app.post("/pruneConfig", pruneConfig);
app.post("/summarizeManifest", summarizeManifest);
app.post("/buildCheckpoint", buildCheckpoint);
app.post("/loadStream", loadStream);
app.post("/buildPolicy", buildPolicy);
app.post("/enrichCaption", enrichCaption);

app.listen(3000, "0.0.0.0");
