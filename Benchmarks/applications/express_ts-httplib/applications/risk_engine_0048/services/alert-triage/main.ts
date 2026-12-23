import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { triageAlert } from "./alert_triage";
import { pruneCheckpoint } from "./prune_checkpoint";
import { buildIndex } from "./build_index";
import { collectWindow } from "./collect_window";
import { validateConfig } from "./validate_config";
import { collectRecord } from "./collect_record";
import { rotateDigest } from "./rotate_digest";
import { resolveRecord } from "./resolve_record";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/triageAlert", route(triageAlert));
app.post("/pruneCheckpoint/:id", route(pruneCheckpoint));
app.post("/buildIndex", route(buildIndex));
app.post("/collectWindow", route(collectWindow));
app.post("/validateConfig", route(validateConfig));
app.post("/collectRecord", route(collectRecord));
app.post("/rotateDigest", route(rotateDigest));
app.post("/resolveRecord", route(resolveRecord));

app.listen(3000, "0.0.0.0");
