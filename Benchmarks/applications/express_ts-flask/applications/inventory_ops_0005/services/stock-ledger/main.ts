import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { adjustStock } from "./stock_adjust";
import { normalizeRecord } from "./normalize_record";
import { collectLedger } from "./collect_ledger";
import { compactBatch } from "./compact_batch";
import { archiveBundle } from "./archive_bundle";
import { verifyLedger } from "./verify_ledger";
import { reconcileReservation } from "./reconcile_reservation";
import { buildBundle } from "./build_bundle";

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
app.post("/adjustStock", route(adjustStock));
app.post("/normalizeRecord", route(normalizeRecord));
app.post("/collectLedger", route(collectLedger));
app.post("/compactBatch", route(compactBatch));
app.post("/archiveBundle", route(archiveBundle));
app.post("/verifyLedger", route(verifyLedger));
app.post("/reconcileReservation", route(reconcileReservation));
app.post("/buildBundle", route(buildBundle));

app.listen(3000, "0.0.0.0");
