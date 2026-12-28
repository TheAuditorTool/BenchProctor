import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { renderThumbnail } from "./thumbnail_render";
import { buildRoster } from "./build_roster";
import { rotateAsset } from "./rotate_asset";
import { resolveStream } from "./resolve_stream";
import { exportStream } from "./export_stream";
import { rotateStream } from "./rotate_stream";
import { exportConfig } from "./export_config";
import { compactWindow } from "./compact_window";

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
const ROUTES = [
  { path: "/renderThumbnail", handler: renderThumbnail },
  { path: "/buildRoster", handler: buildRoster },
  { path: "/rotateAsset", handler: rotateAsset },
  { path: "/resolveStream", handler: resolveStream },
  { path: "/exportStream", handler: exportStream },
  { path: "/rotateStream", handler: rotateStream },
  { path: "/exportConfig", handler: exportConfig },
  { path: "/compactWindow", handler: compactWindow },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
