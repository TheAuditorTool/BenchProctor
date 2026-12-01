import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/inviteMember", inviteMember);
app.post("/rotateWindow", rotateWindow);
app.post("/reconcileRoster", reconcileRoster);
app.post("/reconcileProfile/:id", reconcileProfile);
app.post("/auditWorkspace", auditWorkspace);
app.post("/exportDigest", exportDigest);
app.post("/rotateMembership", rotateMembership);
app.post("/buildCheckpoint", buildCheckpoint);

app.listen(3000, "0.0.0.0");
