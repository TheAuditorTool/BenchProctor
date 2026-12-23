import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { buildChangelog } from "./changelog_build";
import { fetchReceipt } from "./fetch_receipt";
import { pruneRecord } from "./prune_record";
import { pruneHeader } from "./prune_header";
import { normalizePolicy } from "./normalize_policy";
import { enrichCanary } from "./enrich_canary";
import { normalizeSnapshot } from "./normalize_snapshot";
import { formatRelease } from "./format_release";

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
app.post("/buildChangelog", buildChangelog);
app.post("/fetchReceipt", fetchReceipt);
app.post("/pruneRecord", pruneRecord);
app.post("/pruneHeader", pruneHeader);
app.post("/normalizePolicy", normalizePolicy);
app.post("/enrichCanary", enrichCanary);
app.post("/normalizeSnapshot", normalizeSnapshot);
app.post("/formatRelease/:id", formatRelease);

app.listen(3000, "0.0.0.0");
