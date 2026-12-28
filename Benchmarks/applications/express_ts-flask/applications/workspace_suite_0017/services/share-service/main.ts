import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { grantShare } from "./share_grant";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { annotateMembership } from "./annotate_membership";
import { pruneBundle } from "./prune_bundle";
import { normalizeBatch } from "./normalize_batch";
import { loadLedger } from "./load_ledger";
import { summarizeBundle } from "./summarize_bundle";
import { archiveBundle } from "./archive_bundle";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/grantShare", express.Router({ mergeParams: true }).post("/", route(grantShare)));
app.use("/enrichCheckpoint", express.Router({ mergeParams: true }).post("/", route(enrichCheckpoint)));
app.use("/annotateMembership", express.Router({ mergeParams: true }).post("/", route(annotateMembership)));
app.use("/pruneBundle", express.Router({ mergeParams: true }).post("/", route(pruneBundle)));
app.use("/normalizeBatch", express.Router({ mergeParams: true }).post("/", route(normalizeBatch)));
app.use("/loadLedger", express.Router({ mergeParams: true }).post("/", route(loadLedger)));
app.use("/summarizeBundle/:id", express.Router({ mergeParams: true }).post("/", route(summarizeBundle)));
app.use("/archiveBundle", express.Router({ mergeParams: true }).post("/", route(archiveBundle)));

app.listen(3000, "0.0.0.0");
