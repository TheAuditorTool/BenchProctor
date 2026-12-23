import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { planReorder } from "./reorder_plan";
import { summarizeSupplier } from "./summarize_supplier";
import { renderLedger } from "./render_ledger";
import { exportRecord } from "./export_record";
import { loadLedger } from "./load_ledger";
import { compactBatch } from "./compact_batch";
import { mergeManifest } from "./merge_manifest";
import { summarizeReport } from "./summarize_report";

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
const ROUTES = [
  { path: "/planReorder", handler: route(planReorder) },
  { path: "/summarizeSupplier", handler: route(summarizeSupplier) },
  { path: "/renderLedger", handler: route(renderLedger) },
  { path: "/exportRecord", handler: route(exportRecord) },
  { path: "/loadLedger", handler: route(loadLedger) },
  { path: "/compactBatch", handler: route(compactBatch) },
  { path: "/mergeManifest", handler: route(mergeManifest) },
  { path: "/summarizeReport", handler: route(summarizeReport) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
