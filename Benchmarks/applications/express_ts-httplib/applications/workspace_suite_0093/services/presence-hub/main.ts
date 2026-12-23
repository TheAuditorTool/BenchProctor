import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { trackPresence } from "./presence_track";
import { summarizeMembership } from "./summarize_membership";
import { verifyConfig } from "./verify_config";
import { compactCheckpoint } from "./compact_checkpoint";
import { summarizeWorkspace } from "./summarize_workspace";
import { exportCheckpoint } from "./export_checkpoint";
import { loadSchedule } from "./load_schedule";
import { exportIndex } from "./export_index";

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
const ROUTES = [
  { path: "/trackPresence", handler: route(trackPresence) },
  { path: "/summarizeMembership", handler: route(summarizeMembership) },
  { path: "/verifyConfig", handler: route(verifyConfig) },
  { path: "/compactCheckpoint", handler: route(compactCheckpoint) },
  { path: "/summarizeWorkspace", handler: route(summarizeWorkspace) },
  { path: "/exportCheckpoint", handler: route(exportCheckpoint) },
  { path: "/loadSchedule", handler: route(loadSchedule) },
  { path: "/exportIndex", handler: route(exportIndex) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
