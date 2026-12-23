import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { indexMetadata } from "./metadata_index";
import { collectStream } from "./collect_stream";
import { formatStream } from "./format_stream";
import { formatSchedule } from "./format_schedule";
import { summarizeAsset } from "./summarize_asset";
import { summarizeIndex } from "./summarize_index";
import { reconcileRoster } from "./reconcile_roster";
import { archiveCaption } from "./archive_caption";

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
app.route("/indexMetadata").post(route(indexMetadata));
app.route("/collectStream").post(route(collectStream));
app.route("/formatStream").post(route(formatStream));
app.route("/formatSchedule").post(route(formatSchedule));
app.route("/summarizeAsset").post(route(summarizeAsset));
app.route("/summarizeIndex").post(route(summarizeIndex));
app.route("/reconcileRoster").post(route(reconcileRoster));
app.route("/archiveCaption").post(route(archiveCaption));

app.listen(3000, "0.0.0.0");
