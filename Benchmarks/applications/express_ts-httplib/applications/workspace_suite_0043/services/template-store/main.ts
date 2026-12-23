import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { applyTemplate } from "./template_apply";
import { archiveBatch } from "./archive_batch";
import { enrichLedger } from "./enrich_ledger";
import { collectLedger } from "./collect_ledger";
import { fetchBatch } from "./fetch_batch";
import { collectIndex } from "./collect_index";
import { loadRoster } from "./load_roster";
import { compactRoster } from "./compact_roster";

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
app.route("/applyTemplate").post(route(applyTemplate));
app.route("/archiveBatch").post(route(archiveBatch));
app.route("/enrichLedger").post(route(enrichLedger));
app.route("/collectLedger").post(route(collectLedger));
app.route("/fetchBatch").post(route(fetchBatch));
app.route("/collectIndex").post(route(collectIndex));
app.route("/loadRoster").post(route(loadRoster));
app.route("/compactRoster").post(route(compactRoster));

app.listen(3000, "0.0.0.0");
