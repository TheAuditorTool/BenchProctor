import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { applyTemplate } from "./template_apply";
import { archiveRecord } from "./archive_record";
import { loadSnapshot } from "./load_snapshot";
import { renderReport } from "./render_report";
import { validateIndex } from "./validate_index";
import { pruneBatch } from "./prune_batch";
import { loadBundle } from "./load_bundle";
import { archiveLedger } from "./archive_ledger";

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
const ROUTES = [
  { path: "/applyTemplate", handler: applyTemplate },
  { path: "/archiveRecord", handler: archiveRecord },
  { path: "/loadSnapshot", handler: loadSnapshot },
  { path: "/renderReport", handler: renderReport },
  { path: "/validateIndex", handler: validateIndex },
  { path: "/pruneBatch", handler: pruneBatch },
  { path: "/loadBundle", handler: loadBundle },
  { path: "/archiveLedger", handler: archiveLedger },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
