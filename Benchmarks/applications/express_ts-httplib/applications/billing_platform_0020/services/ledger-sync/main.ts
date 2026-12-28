import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { postLedgerEntry } from "./ledger_post";
import { compactSnapshot } from "./compact_snapshot";
import { compactHeader } from "./compact_header";
import { reconcileSummary } from "./reconcile_summary";
import { verifyReport } from "./verify_report";
import { fetchCharge } from "./fetch_charge";
import { fetchThreshold } from "./fetch_threshold";
import { collectReport } from "./collect_report";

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
app.post("/postLedgerEntry", postLedgerEntry);
app.post("/compactSnapshot", compactSnapshot);
app.post("/compactHeader", compactHeader);
app.post("/reconcileSummary", reconcileSummary);
app.post("/verifyReport", verifyReport);
app.post("/fetchCharge", fetchCharge);
app.post("/fetchThreshold/:id", fetchThreshold);
app.post("/collectReport", collectReport);

app.listen(3000, "0.0.0.0");
