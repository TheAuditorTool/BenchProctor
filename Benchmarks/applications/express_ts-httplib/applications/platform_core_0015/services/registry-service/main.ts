import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { registerService } from "./service_register";
import { enrichConfig } from "./enrich_config";
import { auditSchedule } from "./audit_schedule";
import { compactProfile } from "./compact_profile";
import { compactTenant } from "./compact_tenant";
import { archiveThreshold } from "./archive_threshold";
import { pruneReceipt } from "./prune_receipt";
import { rotateQuota } from "./rotate_quota";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/registerService", route(registerService));
app.post("/enrichConfig", route(enrichConfig));
app.post("/auditSchedule/:id", route(auditSchedule));
app.post("/compactProfile", route(compactProfile));
app.post("/compactTenant", route(compactTenant));
app.post("/archiveThreshold", route(archiveThreshold));
app.post("/pruneReceipt", route(pruneReceipt));
app.post("/rotateQuota", route(rotateQuota));

app.listen(3000, "0.0.0.0");
