import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { reviewEditorial } from "./editorial_review";
import { renderSchedule } from "./render_schedule";
import { enrichBundle } from "./enrich_bundle";
import { resolveHeader } from "./resolve_header";
import { mergeLedger } from "./merge_ledger";
import { verifySnapshot } from "./verify_snapshot";
import { archiveSchedule } from "./archive_schedule";
import { annotateManifest } from "./annotate_manifest";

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
app.route("/reviewEditorial").post(reviewEditorial);
app.route("/renderSchedule").post(renderSchedule);
app.route("/enrichBundle").post(enrichBundle);
app.route("/resolveHeader").post(resolveHeader);
app.route("/mergeLedger").post(mergeLedger);
app.route("/verifySnapshot").post(verifySnapshot);
app.route("/archiveSchedule").post(archiveSchedule);
app.route("/annotateManifest").post(annotateManifest);

app.listen(3000, "0.0.0.0");
