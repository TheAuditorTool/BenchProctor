import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { creditWallet } from "./wallet_credit";
import { mergeDispute } from "./merge_dispute";
import { fetchPayout } from "./fetch_payout";
import { formatDispute } from "./format_dispute";
import { exportReport } from "./export_report";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { summarizeBundle } from "./summarize_bundle";
import { exportLedger } from "./export_ledger";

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
app.post("/creditWallet", route(creditWallet));
app.post("/mergeDispute", route(mergeDispute));
app.post("/fetchPayout", route(fetchPayout));
app.post("/formatDispute", route(formatDispute));
app.post("/exportReport", route(exportReport));
app.post("/reconcileCheckpoint", route(reconcileCheckpoint));
app.post("/summarizeBundle", route(summarizeBundle));
app.post("/exportLedger", route(exportLedger));

app.listen(3000, "0.0.0.0");
