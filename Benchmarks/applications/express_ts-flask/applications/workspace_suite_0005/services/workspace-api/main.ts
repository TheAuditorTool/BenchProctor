import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { openWorkspace } from "./workspace_open";
import { rotateThreshold } from "./rotate_threshold";
import { auditReceipt } from "./audit_receipt";
import { fetchDigest } from "./fetch_digest";
import { archiveDigest } from "./archive_digest";
import { rotateBundle } from "./rotate_bundle";
import { verifyComment } from "./verify_comment";
import { reconcileThreshold } from "./reconcile_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/openWorkspace", route(openWorkspace));
app.post("/rotateThreshold", route(rotateThreshold));
app.post("/auditReceipt", route(auditReceipt));
app.post("/fetchDigest", route(fetchDigest));
app.post("/archiveDigest", route(archiveDigest));
app.post("/rotateBundle", route(rotateBundle));
app.post("/verifyComment", route(verifyComment));
app.post("/reconcileThreshold/:id", route(reconcileThreshold));

app.listen(3000, "0.0.0.0");
