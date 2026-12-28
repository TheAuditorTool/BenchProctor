import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { pushSyndication } from "./syndication_push";
import { pruneSummary } from "./prune_summary";
import { compactBatch } from "./compact_batch";
import { verifyRoster } from "./verify_roster";
import { formatProfile } from "./format_profile";
import { pruneArticle } from "./prune_article";
import { archiveReport } from "./archive_report";
import { reconcilePolicy } from "./reconcile_policy";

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
app.use("/pushSyndication", express.Router({ mergeParams: true }).post("/", pushSyndication));
app.use("/pruneSummary", express.Router({ mergeParams: true }).post("/", pruneSummary));
app.use("/compactBatch", express.Router({ mergeParams: true }).post("/", compactBatch));
app.use("/verifyRoster", express.Router({ mergeParams: true }).post("/", verifyRoster));
app.use("/formatProfile", express.Router({ mergeParams: true }).post("/", formatProfile));
app.use("/pruneArticle", express.Router({ mergeParams: true }).post("/", pruneArticle));
app.use("/archiveReport", express.Router({ mergeParams: true }).post("/", archiveReport));
app.use("/reconcilePolicy/:id", express.Router({ mergeParams: true }).post("/", reconcilePolicy));

app.listen(3000, "0.0.0.0");
