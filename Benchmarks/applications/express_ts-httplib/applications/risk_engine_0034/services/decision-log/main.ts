import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { recordDecision } from "./decision_record";
import { rotateSchedule } from "./rotate_schedule";
import { formatDecision } from "./format_decision";
import { formatDigest } from "./format_digest";
import { enrichIndex } from "./enrich_index";
import { publishLedger } from "./publish_ledger";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { loadScreening } from "./load_screening";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/recordDecision").post(recordDecision);
app.route("/rotateSchedule").post(rotateSchedule);
app.route("/formatDecision").post(formatDecision);
app.route("/formatDigest").post(formatDigest);
app.route("/enrichIndex").post(enrichIndex);
app.route("/publishLedger").post(publishLedger);
app.route("/summarizeCheckpoint").post(summarizeCheckpoint);
app.route("/loadScreening").post(loadScreening);

app.listen(3000, "0.0.0.0");
