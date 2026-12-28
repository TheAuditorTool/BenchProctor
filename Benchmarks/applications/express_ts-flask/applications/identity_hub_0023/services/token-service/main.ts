import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { mintToken } from "./token_mint";
import { annotatePolicy } from "./annotate_policy";
import { resolveSummary } from "./resolve_summary";
import { mergeSession } from "./merge_session";
import { normalizeDevice } from "./normalize_device";
import { resolveDevice } from "./resolve_device";
import { verifySummary } from "./verify_summary";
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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/mintToken", handler: mintToken },
  { path: "/annotatePolicy", handler: annotatePolicy },
  { path: "/resolveSummary", handler: resolveSummary },
  { path: "/mergeSession", handler: mergeSession },
  { path: "/normalizeDevice", handler: normalizeDevice },
  { path: "/resolveDevice", handler: resolveDevice },
  { path: "/verifySummary", handler: verifySummary },
  { path: "/annotateSnapshot", handler: annotateSnapshot },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
