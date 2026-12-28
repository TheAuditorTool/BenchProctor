import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { applyRedaction } from "./redaction_apply";
import { loadSignature } from "./load_signature";
import { loadIndex } from "./load_index";
import { formatBundle } from "./format_bundle";
import { publishSummary } from "./publish_summary";
import { annotateBundle } from "./annotate_bundle";
import { enrichSchedule } from "./enrich_schedule";
import { rotateRoster } from "./rotate_roster";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyRedaction", handler: applyRedaction },
  { path: "/loadSignature", handler: loadSignature },
  { path: "/loadIndex", handler: loadIndex },
  { path: "/formatBundle", handler: formatBundle },
  { path: "/publishSummary", handler: publishSummary },
  { path: "/annotateBundle", handler: annotateBundle },
  { path: "/enrichSchedule", handler: enrichSchedule },
  { path: "/rotateRoster", handler: rotateRoster },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
