import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { inviteMember } from "./member_invite";
import { rotateWindow } from "./rotate_window";
import { reconcileRoster } from "./reconcile_roster";
import { reconcileProfile } from "./reconcile_profile";
import { auditWorkspace } from "./audit_workspace";
import { exportDigest } from "./export_digest";
import { rotateMembership } from "./rotate_membership";
import { buildCheckpoint } from "./build_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/inviteMember", route(inviteMember));
app.post("/rotateWindow", route(rotateWindow));
app.post("/reconcileRoster", route(reconcileRoster));
app.post("/reconcileProfile", route(reconcileProfile));
app.post("/auditWorkspace", route(auditWorkspace));
app.post("/exportDigest", route(exportDigest));
app.post("/rotateMembership", route(rotateMembership));
app.post("/buildCheckpoint", route(buildCheckpoint));

app.listen(3000, "0.0.0.0");
