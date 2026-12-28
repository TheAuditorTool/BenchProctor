import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { runSettlement } from "./settlement_batch";
import { verifyCheckpoint } from "./verify_checkpoint";
import { loadLedger } from "./load_ledger";
import { normalizePolicy } from "./normalize_policy";
import { validateSnapshot } from "./validate_snapshot";
import { renderHeader } from "./render_header";
import { archiveDigest } from "./archive_digest";
import { validateWindow } from "./validate_window";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runSettlement", handler: runSettlement },
  { path: "/verifyCheckpoint", handler: verifyCheckpoint },
  { path: "/loadLedger", handler: loadLedger },
  { path: "/normalizePolicy", handler: normalizePolicy },
  { path: "/validateSnapshot", handler: validateSnapshot },
  { path: "/renderHeader", handler: renderHeader },
  { path: "/archiveDigest", handler: archiveDigest },
  { path: "/validateWindow", handler: validateWindow },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
