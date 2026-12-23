import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { composeTemplate } from "./template_compose";
import { compactCheckpoint } from "./compact_checkpoint";
import { normalizePolicy } from "./normalize_policy";
import { resolveConfig } from "./resolve_config";
import { pruneDigest } from "./prune_digest";
import { reconcileManifest } from "./reconcile_manifest";
import { publishSubscription } from "./publish_subscription";
import { loadConfig } from "./load_config";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/composeTemplate", express.Router({ mergeParams: true }).post("/", route(composeTemplate)));
app.use("/compactCheckpoint", express.Router({ mergeParams: true }).post("/", route(compactCheckpoint)));
app.use("/normalizePolicy", express.Router({ mergeParams: true }).post("/", route(normalizePolicy)));
app.use("/resolveConfig", express.Router({ mergeParams: true }).post("/", route(resolveConfig)));
app.use("/pruneDigest", express.Router({ mergeParams: true }).post("/", route(pruneDigest)));
app.use("/reconcileManifest", express.Router({ mergeParams: true }).post("/", route(reconcileManifest)));
app.use("/publishSubscription", express.Router({ mergeParams: true }).post("/", route(publishSubscription)));
app.use("/loadConfig/:id", express.Router({ mergeParams: true }).post("/", route(loadConfig)));

app.listen(3000, "0.0.0.0");
