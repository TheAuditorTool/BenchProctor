import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { evaluateRule } from "./rule_evaluate";
import { pruneSchedule } from "./prune_schedule";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { validateBundle } from "./validate_bundle";
import { normalizeLedger } from "./normalize_ledger";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { pruneReport } from "./prune_report";
import { enrichRecord } from "./enrich_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/evaluateRule", handler: evaluateRule },
  { path: "/pruneSchedule", handler: pruneSchedule },
  { path: "/normalizeCheckpoint", handler: normalizeCheckpoint },
  { path: "/validateBundle", handler: validateBundle },
  { path: "/normalizeLedger", handler: normalizeLedger },
  { path: "/rotateCheckpoint", handler: rotateCheckpoint },
  { path: "/pruneReport", handler: pruneReport },
  { path: "/enrichRecord", handler: enrichRecord },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
