import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { createLabel } from "./label_create";
import { mergeCheckpoint } from "./merge_checkpoint";
import { compactReceipt } from "./compact_receipt";
import { auditCarrier } from "./audit_carrier";
import { loadShipment } from "./load_shipment";
import { buildThreshold } from "./build_threshold";
import { pruneCarrier } from "./prune_carrier";
import { publishConfig } from "./publish_config";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createLabel", route(createLabel));
app.post("/mergeCheckpoint", route(mergeCheckpoint));
app.post("/compactReceipt", route(compactReceipt));
app.post("/auditCarrier", route(auditCarrier));
app.post("/loadShipment", route(loadShipment));
app.post("/buildThreshold", route(buildThreshold));
app.post("/pruneCarrier", route(pruneCarrier));
app.post("/publishConfig", route(publishConfig));

app.listen(3000, "0.0.0.0");
