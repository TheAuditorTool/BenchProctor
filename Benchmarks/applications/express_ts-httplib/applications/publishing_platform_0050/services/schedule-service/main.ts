import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { schedulePublication } from "./publish_schedule";
import { publishConfig } from "./publish_config";
import { publishDigest } from "./publish_digest";
import { verifyReport } from "./verify_report";
import { exportArticle } from "./export_article";
import { mergeHeader } from "./merge_header";
import { publishArticle } from "./publish_article";
import { pruneBatch } from "./prune_batch";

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
  { path: "/schedulePublication", handler: route(schedulePublication) },
  { path: "/publishConfig", handler: route(publishConfig) },
  { path: "/publishDigest", handler: route(publishDigest) },
  { path: "/verifyReport", handler: route(verifyReport) },
  { path: "/exportArticle", handler: route(exportArticle) },
  { path: "/mergeHeader", handler: route(mergeHeader) },
  { path: "/publishArticle", handler: route(publishArticle) },
  { path: "/pruneBatch", handler: route(pruneBatch) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
