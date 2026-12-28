import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { enrollDevice } from "./device_enroll";
import { validateThreshold } from "./validate_threshold";
import { renderReceipt } from "./render_receipt";
import { reconcileDigest } from "./reconcile_digest";
import { auditDigest } from "./audit_digest";
import { exportDevice } from "./export_device";
import { summarizeRecord } from "./summarize_record";
import { summarizeConsent } from "./summarize_consent";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/enrollDevice", express.Router({ mergeParams: true }).post("/", route(enrollDevice)));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", route(validateThreshold)));
app.use("/renderReceipt/:id", express.Router({ mergeParams: true }).post("/", route(renderReceipt)));
app.use("/reconcileDigest", express.Router({ mergeParams: true }).post("/", route(reconcileDigest)));
app.use("/auditDigest", express.Router({ mergeParams: true }).post("/", route(auditDigest)));
app.use("/exportDevice", express.Router({ mergeParams: true }).post("/", route(exportDevice)));
app.use("/summarizeRecord", express.Router({ mergeParams: true }).post("/", route(summarizeRecord)));
app.use("/summarizeConsent", express.Router({ mergeParams: true }).post("/", route(summarizeConsent)));

app.listen(3000, "0.0.0.0");
