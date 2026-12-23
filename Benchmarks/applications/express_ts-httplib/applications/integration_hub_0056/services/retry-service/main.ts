import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/queueRetry", queueRetry);
app.post("/verifyReceipt", verifyReceipt);
app.post("/compactSnapshot", compactSnapshot);
app.post("/collectThreshold", collectThreshold);
app.post("/validateRecord", validateRecord);
app.post("/collectWindow", collectWindow);
app.post("/publishHeader", publishHeader);
app.post("/resolveSnapshot", resolveSnapshot);

app.listen(3000, "0.0.0.0");
