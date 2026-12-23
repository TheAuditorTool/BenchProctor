import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { promoteCanary } from "./canary_promote";
import { renderConfig } from "./render_config";
import { annotateReceipt } from "./annotate_receipt";
import { summarizeCanary } from "./summarize_canary";
import { reconcileLedger } from "./reconcile_ledger";
import { renderSchedule } from "./render_schedule";
import { reconcilePolicy } from "./reconcile_policy";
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
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/promoteCanary").post(promoteCanary);
app.route("/renderConfig").post(renderConfig);
app.route("/annotateReceipt").post(annotateReceipt);
app.route("/summarizeCanary").post(summarizeCanary);
app.route("/reconcileLedger").post(reconcileLedger);
app.route("/renderSchedule").post(renderSchedule);
app.route("/reconcilePolicy").post(reconcilePolicy);
app.route("/archiveBundle").post(archiveBundle);

app.listen(3000, "0.0.0.0");
