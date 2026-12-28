import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { requestReturn } from "./return_request";
import { annotateFulfillment } from "./annotate_fulfillment";
import { annotateLedger } from "./annotate_ledger";
import { annotateRoster } from "./annotate_roster";
import { validateProfile } from "./validate_profile";
import { exportProfile } from "./export_profile";
import { rotateCart } from "./rotate_cart";
import { collectLedger } from "./collect_ledger";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/requestReturn", handler: requestReturn },
  { path: "/annotateFulfillment", handler: annotateFulfillment },
  { path: "/annotateLedger", handler: annotateLedger },
  { path: "/annotateRoster", handler: annotateRoster },
  { path: "/validateProfile", handler: validateProfile },
  { path: "/exportProfile", handler: exportProfile },
  { path: "/rotateCart", handler: rotateCart },
  { path: "/collectLedger", handler: collectLedger },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
