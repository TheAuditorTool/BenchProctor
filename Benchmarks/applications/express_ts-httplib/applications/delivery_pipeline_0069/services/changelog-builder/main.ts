import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { buildChangelog } from "./changelog_build";
import { archiveConfig } from "./archive_config";
import { archiveWindow } from "./archive_window";
import { loadApproval } from "./load_approval";
import { archiveThreshold } from "./archive_threshold";
import { exportThreshold } from "./export_threshold";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { buildConfig } from "./build_config";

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
const ROUTES = [
  { path: "/buildChangelog", handler: route(buildChangelog) },
  { path: "/archiveConfig", handler: route(archiveConfig) },
  { path: "/archiveWindow", handler: route(archiveWindow) },
  { path: "/loadApproval", handler: route(loadApproval) },
  { path: "/archiveThreshold", handler: route(archiveThreshold) },
  { path: "/exportThreshold", handler: route(exportThreshold) },
  { path: "/rotateCheckpoint", handler: route(rotateCheckpoint) },
  { path: "/buildConfig", handler: route(buildConfig) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
