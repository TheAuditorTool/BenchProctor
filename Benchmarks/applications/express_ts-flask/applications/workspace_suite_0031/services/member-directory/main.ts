import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { inviteMember } from "./member_invite";
import { renderDocument } from "./render_document";
import { exportProfile } from "./export_profile";
import { enrichBatch } from "./enrich_batch";
import { collectProfile } from "./collect_profile";
import { reconcileWorkspace } from "./reconcile_workspace";
import { pruneThreshold } from "./prune_threshold";
import { mergeSummary } from "./merge_summary";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/inviteMember", handler: route(inviteMember) },
  { path: "/renderDocument", handler: route(renderDocument) },
  { path: "/exportProfile", handler: route(exportProfile) },
  { path: "/enrichBatch", handler: route(enrichBatch) },
  { path: "/collectProfile", handler: route(collectProfile) },
  { path: "/reconcileWorkspace", handler: route(reconcileWorkspace) },
  { path: "/pruneThreshold", handler: route(pruneThreshold) },
  { path: "/mergeSummary", handler: route(mergeSummary) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
