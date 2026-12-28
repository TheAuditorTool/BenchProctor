import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { computeTax } from "./tax_rate";
import { exportWindow } from "./export_window";
import { pruneProfile } from "./prune_profile";
import { compactSnapshot } from "./compact_snapshot";
import { auditReceipt } from "./audit_receipt";
import { archiveDunning } from "./archive_dunning";
import { rotateSnapshot } from "./rotate_snapshot";
import { pruneHeader } from "./prune_header";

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
app.use("/computeTax", express.Router({ mergeParams: true }).post("/", computeTax));
app.use("/exportWindow", express.Router({ mergeParams: true }).post("/", exportWindow));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", pruneProfile));
app.use("/compactSnapshot", express.Router({ mergeParams: true }).post("/", compactSnapshot));
app.use("/auditReceipt", express.Router({ mergeParams: true }).post("/", auditReceipt));
app.use("/archiveDunning", express.Router({ mergeParams: true }).post("/", archiveDunning));
app.use("/rotateSnapshot", express.Router({ mergeParams: true }).post("/", rotateSnapshot));
app.use("/pruneHeader", express.Router({ mergeParams: true }).post("/", pruneHeader));

app.listen(3000, "0.0.0.0");
