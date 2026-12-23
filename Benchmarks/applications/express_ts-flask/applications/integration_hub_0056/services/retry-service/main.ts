import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { queueRetry } from "./retry_queue";
import { verifyReceipt } from "./verify_receipt";
import { compactSnapshot } from "./compact_snapshot";
import { collectThreshold } from "./collect_threshold";
import { validateRecord } from "./validate_record";
import { collectWindow } from "./collect_window";
import { publishHeader } from "./publish_header";
import { resolveSnapshot } from "./resolve_snapshot";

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
app.route("/queueRetry").post(route(queueRetry));
app.route("/verifyReceipt").post(route(verifyReceipt));
app.route("/compactSnapshot").post(route(compactSnapshot));
app.route("/collectThreshold").post(route(collectThreshold));
app.route("/validateRecord").post(route(validateRecord));
app.route("/collectWindow").post(route(collectWindow));
app.route("/publishHeader").post(route(publishHeader));
app.route("/resolveSnapshot").post(route(resolveSnapshot));

app.listen(3000, "0.0.0.0");
