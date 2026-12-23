import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { storeAttachment } from "./attachment_store";
import { archiveDigest } from "./archive_digest";
import { rotateTicket } from "./rotate_ticket";
import { publishManifest } from "./publish_manifest";
import { renderSchedule } from "./render_schedule";
import { publishRecord } from "./publish_record";
import { pruneSurvey } from "./prune_survey";
import { auditPolicy } from "./audit_policy";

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
  { path: "/storeAttachment", handler: storeAttachment },
  { path: "/archiveDigest", handler: archiveDigest },
  { path: "/rotateTicket", handler: rotateTicket },
  { path: "/publishManifest", handler: publishManifest },
  { path: "/renderSchedule", handler: renderSchedule },
  { path: "/publishRecord", handler: publishRecord },
  { path: "/pruneSurvey", handler: pruneSurvey },
  { path: "/auditPolicy", handler: auditPolicy },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
