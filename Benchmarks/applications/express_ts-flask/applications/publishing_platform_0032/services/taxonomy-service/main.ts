import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { tagTaxonomy } from "./taxonomy_tag";
import { fetchSyndication } from "./fetch_syndication";
import { collectRecord } from "./collect_record";
import { compactSchedule } from "./compact_schedule";
import { summarizeThreshold } from "./summarize_threshold";
import { reconcileRoster } from "./reconcile_roster";
import { renderRevision } from "./render_revision";
import { publishDigest } from "./publish_digest";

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
  { path: "/tagTaxonomy", handler: tagTaxonomy },
  { path: "/fetchSyndication", handler: fetchSyndication },
  { path: "/collectRecord", handler: collectRecord },
  { path: "/compactSchedule", handler: compactSchedule },
  { path: "/summarizeThreshold", handler: summarizeThreshold },
  { path: "/reconcileRoster", handler: reconcileRoster },
  { path: "/renderRevision", handler: renderRevision },
  { path: "/publishDigest", handler: publishDigest },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
