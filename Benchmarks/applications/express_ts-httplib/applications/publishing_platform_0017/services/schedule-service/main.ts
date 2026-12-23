import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { schedulePublication } from "./publish_schedule";
import { renderIndex } from "./render_index";
import { renderConfig } from "./render_config";
import { rotateManifest } from "./rotate_manifest";
import { fetchRevision } from "./fetch_revision";
import { compactThreshold } from "./compact_threshold";
import { publishThreshold } from "./publish_threshold";
import { pruneRecord } from "./prune_record";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/schedulePublication", schedulePublication);
app.post("/renderIndex", renderIndex);
app.post("/renderConfig", renderConfig);
app.post("/rotateManifest", rotateManifest);
app.post("/fetchRevision", fetchRevision);
app.post("/compactThreshold", compactThreshold);
app.post("/publishThreshold", publishThreshold);
app.post("/pruneRecord", pruneRecord);

app.listen(3000, "0.0.0.0");
