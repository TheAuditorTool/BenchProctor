import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { dispatchCarrier } from "./carrier_dispatch";
import { compactDigest } from "./compact_digest";
import { renderDigest } from "./render_digest";
import { exportProfile } from "./export_profile";
import { collectShipment } from "./collect_shipment";
import { verifyDigest } from "./verify_digest";
import { publishWindow } from "./publish_window";
import { auditReceipt } from "./audit_receipt";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/dispatchCarrier").post(route(dispatchCarrier));
app.route("/compactDigest").post(route(compactDigest));
app.route("/renderDigest").post(route(renderDigest));
app.route("/exportProfile").post(route(exportProfile));
app.route("/collectShipment").post(route(collectShipment));
app.route("/verifyDigest").post(route(verifyDigest));
app.route("/publishWindow").post(route(publishWindow));
app.route("/auditReceipt").post(route(auditReceipt));

app.listen(3000, "0.0.0.0");
