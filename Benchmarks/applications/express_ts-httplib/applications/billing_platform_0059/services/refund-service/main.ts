import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { issueRefund } from "./refund_issue";
import { annotateBatch } from "./annotate_batch";
import { verifyProfile } from "./verify_profile";
import { pruneInvoice } from "./prune_invoice";
import { enrichStatement } from "./enrich_statement";
import { prunePolicy } from "./prune_policy";
import { formatRoster } from "./format_roster";
import { reconcileStatement } from "./reconcile_statement";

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
app.post("/issueRefund", issueRefund);
app.post("/annotateBatch", annotateBatch);
app.post("/verifyProfile", verifyProfile);
app.post("/pruneInvoice", pruneInvoice);
app.post("/enrichStatement", enrichStatement);
app.post("/prunePolicy", prunePolicy);
app.post("/formatRoster", formatRoster);
app.post("/reconcileStatement", reconcileStatement);

app.listen(3000, "0.0.0.0");
