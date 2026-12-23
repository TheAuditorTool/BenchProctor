import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { inviteMember } from "./member_invite";
import { renderDocument } from "./render_document";
import { exportProfile } from "./export_profile";
import { enrichBatch } from "./enrich_batch";
import { collectProfile } from "./collect_profile";
import { reconcileWorkspace } from "./reconcile_workspace";
import { pruneThreshold } from "./prune_threshold";
import { mergeSummary } from "./merge_summary";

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
app.route("/inviteMember").post(inviteMember);
app.route("/renderDocument").post(renderDocument);
app.route("/exportProfile").post(exportProfile);
app.route("/enrichBatch").post(enrichBatch);
app.route("/collectProfile").post(collectProfile);
app.route("/reconcileWorkspace").post(reconcileWorkspace);
app.route("/pruneThreshold").post(pruneThreshold);
app.route("/mergeSummary/:id").post(mergeSummary);

app.listen(3000, "0.0.0.0");
