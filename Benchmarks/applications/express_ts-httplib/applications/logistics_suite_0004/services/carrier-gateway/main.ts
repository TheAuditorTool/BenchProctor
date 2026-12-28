import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/dispatchCarrier", express.Router({ mergeParams: true }).post("/", dispatchCarrier));
app.use("/collectDigest", express.Router({ mergeParams: true }).post("/", collectDigest));
app.use("/reconcileShipment", express.Router({ mergeParams: true }).post("/", reconcileShipment));
app.use("/fetchProfile", express.Router({ mergeParams: true }).post("/", fetchProfile));
app.use("/exportRecord", express.Router({ mergeParams: true }).post("/", exportRecord));
app.use("/pruneIndex/:id", express.Router({ mergeParams: true }).post("/", pruneIndex));
app.use("/verifyCheckpoint", express.Router({ mergeParams: true }).post("/", verifyCheckpoint));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", pruneProfile));

app.listen(3000, "0.0.0.0");
