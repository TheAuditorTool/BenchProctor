import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { startCheckout } from "./checkout_session";
import { collectHeader } from "./collect_header";
import { archiveCart } from "./archive_cart";
import { auditLedger } from "./audit_ledger";
import { pruneFulfillment } from "./prune_fulfillment";
import { formatSummary } from "./format_summary";
import { annotateBundle } from "./annotate_bundle";
import { buildSnapshot } from "./build_snapshot";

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
const ROUTES = [
  { path: "/startCheckout", handler: route(startCheckout) },
  { path: "/collectHeader", handler: route(collectHeader) },
  { path: "/archiveCart", handler: route(archiveCart) },
  { path: "/auditLedger", handler: route(auditLedger) },
  { path: "/pruneFulfillment", handler: route(pruneFulfillment) },
  { path: "/formatSummary", handler: route(formatSummary) },
  { path: "/annotateBundle/:id", handler: route(annotateBundle) },
  { path: "/buildSnapshot", handler: route(buildSnapshot) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
