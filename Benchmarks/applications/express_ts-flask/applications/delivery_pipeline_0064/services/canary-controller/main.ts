import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { promoteCanary } from "./canary_promote";
import { compactSummary } from "./compact_summary";
import { publishCheckpoint } from "./publish_checkpoint";
import { renderApproval } from "./render_approval";
import { loadWindow } from "./load_window";
import { normalizeRecord } from "./normalize_record";
import { annotateBatch } from "./annotate_batch";
import { publishManifest } from "./publish_manifest";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/promoteCanary", handler: promoteCanary },
  { path: "/compactSummary", handler: compactSummary },
  { path: "/publishCheckpoint", handler: publishCheckpoint },
  { path: "/renderApproval", handler: renderApproval },
  { path: "/loadWindow", handler: loadWindow },
  { path: "/normalizeRecord", handler: normalizeRecord },
  { path: "/annotateBatch", handler: annotateBatch },
  { path: "/publishManifest", handler: publishManifest },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
