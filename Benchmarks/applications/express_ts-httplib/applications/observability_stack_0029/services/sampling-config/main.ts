import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { configureSample } from "./sample_config";
import { auditMetric } from "./audit_metric";
import { fetchDigest } from "./fetch_digest";
import { validateThreshold } from "./validate_threshold";
import { rotateBatch } from "./rotate_batch";
import { fetchThreshold } from "./fetch_threshold";
import { resolveConfig } from "./resolve_config";
import { normalizeRecord } from "./normalize_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/configureSample", handler: route(configureSample) },
  { path: "/auditMetric", handler: route(auditMetric) },
  { path: "/fetchDigest", handler: route(fetchDigest) },
  { path: "/validateThreshold", handler: route(validateThreshold) },
  { path: "/rotateBatch", handler: route(rotateBatch) },
  { path: "/fetchThreshold", handler: route(fetchThreshold) },
  { path: "/resolveConfig", handler: route(resolveConfig) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
