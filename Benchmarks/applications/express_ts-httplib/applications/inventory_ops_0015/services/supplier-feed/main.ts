import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { pullSupplierFeed } from "./supplier_feed";
import { renderReservation } from "./render_reservation";
import { rotateBatch } from "./rotate_batch";
import { validateDigest } from "./validate_digest";
import { annotateIndex } from "./annotate_index";
import { reconcileConfig } from "./reconcile_config";
import { exportHeader } from "./export_header";
import { annotateLedger } from "./annotate_ledger";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/pullSupplierFeed", route(pullSupplierFeed));
app.post("/renderReservation", route(renderReservation));
app.post("/rotateBatch", route(rotateBatch));
app.post("/validateDigest/:id", route(validateDigest));
app.post("/annotateIndex", route(annotateIndex));
app.post("/reconcileConfig", route(reconcileConfig));
app.post("/exportHeader", route(exportHeader));
app.post("/annotateLedger", route(annotateLedger));

app.listen(3000, "0.0.0.0");
