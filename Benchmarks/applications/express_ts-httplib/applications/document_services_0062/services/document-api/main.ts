import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { uploadDocument } from "./document_upload";
import { buildConfig } from "./build_config";
import { publishReport } from "./publish_report";
import { auditThreshold } from "./audit_threshold";
import { enrichManifest } from "./enrich_manifest";
import { exportSnapshot } from "./export_snapshot";
import { mergeAttachment } from "./merge_attachment";
import { archiveThreshold } from "./archive_threshold";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadDocument", route(uploadDocument));
app.post("/buildConfig", route(buildConfig));
app.post("/publishReport", route(publishReport));
app.post("/auditThreshold", route(auditThreshold));
app.post("/enrichManifest", route(enrichManifest));
app.post("/exportSnapshot", route(exportSnapshot));
app.post("/mergeAttachment", route(mergeAttachment));
app.post("/archiveThreshold", route(archiveThreshold));

app.listen(3000, "0.0.0.0");
