import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { openDispute } from "./dispute_open";
import { rotateHeader } from "./rotate_header";
import { formatProfile } from "./format_profile";
import { loadManifest } from "./load_manifest";
import { enrichWallet } from "./enrich_wallet";
import { enrichThreshold } from "./enrich_threshold";
import { resolveReceipt } from "./resolve_receipt";
import { rotateThreshold } from "./rotate_threshold";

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
app.post("/openDispute", route(openDispute));
app.post("/rotateHeader", route(rotateHeader));
app.post("/formatProfile", route(formatProfile));
app.post("/loadManifest", route(loadManifest));
app.post("/enrichWallet", route(enrichWallet));
app.post("/enrichThreshold", route(enrichThreshold));
app.post("/resolveReceipt", route(resolveReceipt));
app.post("/rotateThreshold", route(rotateThreshold));

app.listen(3000, "0.0.0.0");
