import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/shopRate").post(route(shopRate));
app.route("/loadSnapshot").post(route(loadSnapshot));
app.route("/reconcileProfile").post(route(reconcileProfile));
app.route("/summarizeDigest").post(route(summarizeDigest));
app.route("/resolveRoster").post(route(resolveRoster));
app.route("/archiveManifest").post(route(archiveManifest));
app.route("/enrichWindow").post(route(enrichWindow));
app.route("/annotateIndex").post(route(annotateIndex));

app.listen(3000, "0.0.0.0");
