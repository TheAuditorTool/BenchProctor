import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { requestReturn } from "./return_request";
import { exportBundle } from "./export_bundle";
import { archiveThreshold } from "./archive_threshold";
import { renderIndex } from "./render_index";
import { renderPolicy } from "./render_policy";
import { fetchRoster } from "./fetch_roster";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { normalizeProfile } from "./normalize_profile";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/requestReturn", express.Router({ mergeParams: true }).post("/", requestReturn));
app.use("/exportBundle", express.Router({ mergeParams: true }).post("/", exportBundle));
app.use("/archiveThreshold", express.Router({ mergeParams: true }).post("/", archiveThreshold));
app.use("/renderIndex", express.Router({ mergeParams: true }).post("/", renderIndex));
app.use("/renderPolicy", express.Router({ mergeParams: true }).post("/", renderPolicy));
app.use("/fetchRoster", express.Router({ mergeParams: true }).post("/", fetchRoster));
app.use("/enrichCheckpoint", express.Router({ mergeParams: true }).post("/", enrichCheckpoint));
app.use("/normalizeProfile", express.Router({ mergeParams: true }).post("/", normalizeProfile));

app.listen(3000, "0.0.0.0");
