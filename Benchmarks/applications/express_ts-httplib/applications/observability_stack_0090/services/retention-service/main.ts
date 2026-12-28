import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { sweepRetention } from "./retention_sweep";
import { rotateTrace } from "./rotate_trace";
import { publishRecord } from "./publish_record";
import { publishHeader } from "./publish_header";
import { annotateSchedule } from "./annotate_schedule";
import { enrichDigest } from "./enrich_digest";
import { formatHeader } from "./format_header";
import { summarizeIndex } from "./summarize_index";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.use("/sweepRetention", express.Router({ mergeParams: true }).post("/", route(sweepRetention)));
app.use("/rotateTrace", express.Router({ mergeParams: true }).post("/", route(rotateTrace)));
app.use("/publishRecord", express.Router({ mergeParams: true }).post("/", route(publishRecord)));
app.use("/publishHeader", express.Router({ mergeParams: true }).post("/", route(publishHeader)));
app.use("/annotateSchedule", express.Router({ mergeParams: true }).post("/", route(annotateSchedule)));
app.use("/enrichDigest/:id", express.Router({ mergeParams: true }).post("/", route(enrichDigest)));
app.use("/formatHeader", express.Router({ mergeParams: true }).post("/", route(formatHeader)));
app.use("/summarizeIndex", express.Router({ mergeParams: true }).post("/", route(summarizeIndex)));

app.listen(3000, "0.0.0.0");
