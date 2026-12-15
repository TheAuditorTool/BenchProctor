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
app.route("/configureSample").post(route(configureSample));
app.route("/auditMetric").post(route(auditMetric));
app.route("/fetchDigest/:id").post(route(fetchDigest));
app.route("/validateThreshold").post(route(validateThreshold));
app.route("/rotateBatch").post(route(rotateBatch));
app.route("/fetchThreshold").post(route(fetchThreshold));
app.route("/resolveConfig").post(route(resolveConfig));
app.route("/normalizeRecord").post(route(normalizeRecord));

app.listen(3000, "0.0.0.0");
