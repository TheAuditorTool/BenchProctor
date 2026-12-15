import express, { Request, Response } from "express";
import session from "express-session";

import { appendAudit } from "./audit_append";
import { validateDigest } from "./validate_digest";
import { rotateSnapshot } from "./rotate_snapshot";
import { validateBatch } from "./validate_batch";
import { archiveLedger } from "./archive_ledger";
import { formatWindow } from "./format_window";
import { resolveSnapshot } from "./resolve_snapshot";
import { resolveSecret } from "./resolve_secret";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/appendAudit", handler: appendAudit },
  { path: "/validateDigest", handler: validateDigest },
  { path: "/rotateSnapshot/:id", handler: rotateSnapshot },
  { path: "/validateBatch", handler: validateBatch },
  { path: "/archiveLedger", handler: archiveLedger },
  { path: "/formatWindow", handler: formatWindow },
  { path: "/resolveSnapshot", handler: resolveSnapshot },
  { path: "/resolveSecret", handler: resolveSecret },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
