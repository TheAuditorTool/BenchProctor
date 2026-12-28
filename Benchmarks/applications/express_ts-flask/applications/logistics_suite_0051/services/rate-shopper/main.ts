import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { shopRate } from "./rate_shop";
import { loadSnapshot } from "./load_snapshot";
import { reconcileProfile } from "./reconcile_profile";
import { summarizeDigest } from "./summarize_digest";
import { resolveRoster } from "./resolve_roster";
import { archiveManifest } from "./archive_manifest";
import { enrichWindow } from "./enrich_window";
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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shopRate", shopRate);
app.post("/loadSnapshot", loadSnapshot);
app.post("/reconcileProfile", reconcileProfile);
app.post("/summarizeDigest", summarizeDigest);
app.post("/resolveRoster", resolveRoster);
app.post("/archiveManifest", archiveManifest);
app.post("/enrichWindow/:id", enrichWindow);
app.post("/annotateIndex", annotateIndex);

app.listen(3000, "0.0.0.0");
