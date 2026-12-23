import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { registerService } from "./service_register";
import { normalizeSecret } from "./normalize_secret";
import { fetchTenant } from "./fetch_tenant";
import { enrichSnapshot } from "./enrich_snapshot";
import { verifyBatch } from "./verify_batch";
import { archiveSummary } from "./archive_summary";
import { verifyWindow } from "./verify_window";
import { exportTenant } from "./export_tenant";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/registerService", express.Router({ mergeParams: true }).post("/", route(registerService)));
app.use("/normalizeSecret", express.Router({ mergeParams: true }).post("/", route(normalizeSecret)));
app.use("/fetchTenant", express.Router({ mergeParams: true }).post("/", route(fetchTenant)));
app.use("/enrichSnapshot", express.Router({ mergeParams: true }).post("/", route(enrichSnapshot)));
app.use("/verifyBatch", express.Router({ mergeParams: true }).post("/", route(verifyBatch)));
app.use("/archiveSummary", express.Router({ mergeParams: true }).post("/", route(archiveSummary)));
app.use("/verifyWindow", express.Router({ mergeParams: true }).post("/", route(verifyWindow)));
app.use("/exportTenant", express.Router({ mergeParams: true }).post("/", route(exportTenant)));

app.listen(3000, "0.0.0.0");
