import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { dispatchCarrier } from "./carrier_dispatch";
import { collectDigest } from "./collect_digest";
import { reconcileShipment } from "./reconcile_shipment";
import { fetchProfile } from "./fetch_profile";
import { exportRecord } from "./export_record";
import { pruneIndex } from "./prune_index";
import { verifyCheckpoint } from "./verify_checkpoint";
import { pruneProfile } from "./prune_profile";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/dispatchCarrier", route(dispatchCarrier));
app.post("/collectDigest", route(collectDigest));
app.post("/reconcileShipment", route(reconcileShipment));
app.post("/fetchProfile", route(fetchProfile));
app.post("/exportRecord", route(exportRecord));
app.post("/pruneIndex/:id", route(pruneIndex));
app.post("/verifyCheckpoint", route(verifyCheckpoint));
app.post("/pruneProfile", route(pruneProfile));

app.listen(3000, "0.0.0.0");
