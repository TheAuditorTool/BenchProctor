import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { renderThumbnail } from "./thumbnail_render";
import { compactManifest } from "./compact_manifest";
import { pruneConfig } from "./prune_config";
import { loadRendition } from "./load_rendition";
import { resolveConfig } from "./resolve_config";
import { verifyPolicy } from "./verify_policy";
import { renderSnapshot } from "./render_snapshot";
import { fetchWindow } from "./fetch_window";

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
app.route("/renderThumbnail").post(route(renderThumbnail));
app.route("/compactManifest").post(route(compactManifest));
app.route("/pruneConfig").post(route(pruneConfig));
app.route("/loadRendition").post(route(loadRendition));
app.route("/resolveConfig").post(route(resolveConfig));
app.route("/verifyPolicy").post(route(verifyPolicy));
app.route("/renderSnapshot").post(route(renderSnapshot));
app.route("/fetchWindow").post(route(fetchWindow));

app.listen(3000, "0.0.0.0");
