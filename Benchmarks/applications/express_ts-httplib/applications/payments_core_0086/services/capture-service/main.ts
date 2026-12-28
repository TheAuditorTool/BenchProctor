import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { settleCapture } from "./capture_settle";
import { resolveReport } from "./resolve_report";
import { annotateReport } from "./annotate_report";
import { rotateBundle } from "./rotate_bundle";
import { verifySchedule } from "./verify_schedule";
import { compactBundle } from "./compact_bundle";
import { validateReceipt } from "./validate_receipt";
import { fetchRecord } from "./fetch_record";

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
app.post("/settleCapture", settleCapture);
app.post("/resolveReport", resolveReport);
app.post("/annotateReport", annotateReport);
app.post("/rotateBundle", rotateBundle);
app.post("/verifySchedule", verifySchedule);
app.post("/compactBundle", compactBundle);
app.post("/validateReceipt", validateReceipt);
app.post("/fetchRecord", fetchRecord);

app.listen(3000, "0.0.0.0");
