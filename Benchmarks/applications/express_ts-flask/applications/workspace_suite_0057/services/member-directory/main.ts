import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { inviteMember } from "./member_invite";
import { formatDocument } from "./format_document";
import { pruneSnapshot } from "./prune_snapshot";
import { validateIndex } from "./validate_index";
import { resolveReport } from "./resolve_report";
import { reconcileDocument } from "./reconcile_document";
import { pruneRoster } from "./prune_roster";
import { archiveRecord } from "./archive_record";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/inviteMember", handler: route(inviteMember) },
  { path: "/formatDocument", handler: route(formatDocument) },
  { path: "/pruneSnapshot", handler: route(pruneSnapshot) },
  { path: "/validateIndex", handler: route(validateIndex) },
  { path: "/resolveReport", handler: route(resolveReport) },
  { path: "/reconcileDocument/:id", handler: route(reconcileDocument) },
  { path: "/pruneRoster", handler: route(pruneRoster) },
  { path: "/archiveRecord", handler: route(archiveRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
