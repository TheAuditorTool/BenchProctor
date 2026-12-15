import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { streamActivity } from "./activity_stream";
import { mergeSnapshot } from "./merge_snapshot";
import { formatSchedule } from "./format_schedule";
import { buildConfig } from "./build_config";
import { annotateRecord } from "./annotate_record";
import { exportProfile } from "./export_profile";
import { verifyReceipt } from "./verify_receipt";
import { annotateBatch } from "./annotate_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/streamActivity", handler: streamActivity },
  { path: "/mergeSnapshot", handler: mergeSnapshot },
  { path: "/formatSchedule", handler: formatSchedule },
  { path: "/buildConfig", handler: buildConfig },
  { path: "/annotateRecord", handler: annotateRecord },
  { path: "/exportProfile", handler: exportProfile },
  { path: "/verifyReceipt", handler: verifyReceipt },
  { path: "/annotateBatch", handler: annotateBatch },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
