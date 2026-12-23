import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/quoteShipment").post(quoteShipment);
app.route("/renderBatch").post(renderBatch);
app.route("/annotatePolicy").post(annotatePolicy);
app.route("/validateHeader").post(validateHeader);
app.route("/rotateProfile").post(rotateProfile);
app.route("/exportReport").post(exportReport);
app.route("/formatCheckpoint").post(formatCheckpoint);
app.route("/annotateSnapshot").post(annotateSnapshot);

app.listen(3000, "0.0.0.0");
