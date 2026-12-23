import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { quoteShipment } from "./shipment_quote";
import { renderBatch } from "./render_batch";
import { annotatePolicy } from "./annotate_policy";
import { validateHeader } from "./validate_header";
import { rotateProfile } from "./rotate_profile";
import { exportReport } from "./export_report";
import { formatCheckpoint } from "./format_checkpoint";
import { annotateSnapshot } from "./annotate_snapshot";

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
app.use("/quoteShipment", express.Router({ mergeParams: true }).post("/", route(quoteShipment)));
app.use("/renderBatch", express.Router({ mergeParams: true }).post("/", route(renderBatch)));
app.use("/annotatePolicy", express.Router({ mergeParams: true }).post("/", route(annotatePolicy)));
app.use("/validateHeader", express.Router({ mergeParams: true }).post("/", route(validateHeader)));
app.use("/rotateProfile", express.Router({ mergeParams: true }).post("/", route(rotateProfile)));
app.use("/exportReport", express.Router({ mergeParams: true }).post("/", route(exportReport)));
app.use("/formatCheckpoint", express.Router({ mergeParams: true }).post("/", route(formatCheckpoint)));
app.use("/annotateSnapshot", express.Router({ mergeParams: true }).post("/", route(annotateSnapshot)));

app.listen(3000, "0.0.0.0");
