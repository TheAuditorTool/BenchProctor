import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { buildChangelog } from "./changelog_build";
import { summarizeDigest } from "./summarize_digest";
import { compactSchedule } from "./compact_schedule";
import { fetchDigest } from "./fetch_digest";
import { formatProfile } from "./format_profile";
import { loadCheckpoint } from "./load_checkpoint";
import { compactManifest } from "./compact_manifest";
import { normalizeIndex } from "./normalize_index";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/buildChangelog").post(buildChangelog);
app.route("/summarizeDigest").post(summarizeDigest);
app.route("/compactSchedule").post(compactSchedule);
app.route("/fetchDigest").post(fetchDigest);
app.route("/formatProfile").post(formatProfile);
app.route("/loadCheckpoint").post(loadCheckpoint);
app.route("/compactManifest").post(compactManifest);
app.route("/normalizeIndex").post(normalizeIndex);

app.listen(3000, "0.0.0.0");
