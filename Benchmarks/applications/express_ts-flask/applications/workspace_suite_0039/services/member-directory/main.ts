import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { inviteMember } from "./member_invite";
import { compactDigest } from "./compact_digest";
import { validateWorkspace } from "./validate_workspace";
import { summarizeMembership } from "./summarize_membership";
import { resolveBatch } from "./resolve_batch";
import { publishCheckpoint } from "./publish_checkpoint";
import { exportMembership } from "./export_membership";
import { buildDigest } from "./build_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/inviteMember", route(inviteMember));
app.post("/compactDigest", route(compactDigest));
app.post("/validateWorkspace", route(validateWorkspace));
app.post("/summarizeMembership", route(summarizeMembership));
app.post("/resolveBatch", route(resolveBatch));
app.post("/publishCheckpoint", route(publishCheckpoint));
app.post("/exportMembership/:id", route(exportMembership));
app.post("/buildDigest", route(buildDigest));

app.listen(3000, "0.0.0.0");
