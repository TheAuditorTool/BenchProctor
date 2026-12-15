import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { indexMetadata } from "./metadata_index";
import { verifyThreshold } from "./verify_threshold";
import { rotateSnapshot } from "./rotate_snapshot";
import { exportWindow } from "./export_window";
import { loadReport } from "./load_report";
import { exportProfile } from "./export_profile";
import { fetchDigest } from "./fetch_digest";
import { resolveDigest } from "./resolve_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/indexMetadata", handler: route(indexMetadata) },
  { path: "/verifyThreshold", handler: route(verifyThreshold) },
  { path: "/rotateSnapshot/:id", handler: route(rotateSnapshot) },
  { path: "/exportWindow", handler: route(exportWindow) },
  { path: "/loadReport", handler: route(loadReport) },
  { path: "/exportProfile", handler: route(exportProfile) },
  { path: "/fetchDigest", handler: route(fetchDigest) },
  { path: "/resolveDigest", handler: route(resolveDigest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
