import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { syncWatchlist } from "./watchlist_sync";
import { fetchPolicy } from "./fetch_policy";
import { loadSummary } from "./load_summary";
import { enrichHeader } from "./enrich_header";
import { formatSummary } from "./format_summary";
import { compactConfig } from "./compact_config";
import { renderCase } from "./render_case";
import { archiveSchedule } from "./archive_schedule";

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
app.use("/syncWatchlist", express.Router({ mergeParams: true }).post("/", route(syncWatchlist)));
app.use("/fetchPolicy", express.Router({ mergeParams: true }).post("/", route(fetchPolicy)));
app.use("/loadSummary", express.Router({ mergeParams: true }).post("/", route(loadSummary)));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", route(enrichHeader)));
app.use("/formatSummary", express.Router({ mergeParams: true }).post("/", route(formatSummary)));
app.use("/compactConfig", express.Router({ mergeParams: true }).post("/", route(compactConfig)));
app.use("/renderCase", express.Router({ mergeParams: true }).post("/", route(renderCase)));
app.use("/archiveSchedule", express.Router({ mergeParams: true }).post("/", route(archiveSchedule)));

app.listen(3000, "0.0.0.0");
