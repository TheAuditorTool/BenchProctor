import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { creditWallet } from "./wallet_credit";
import { archiveRecord } from "./archive_record";
import { mergeWindow } from "./merge_window";
import { formatSchedule } from "./format_schedule";
import { loadManifest } from "./load_manifest";
import { formatSummary } from "./format_summary";
import { loadPayout } from "./load_payout";
import { validateHeader } from "./validate_header";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/creditWallet", handler: creditWallet },
  { path: "/archiveRecord", handler: archiveRecord },
  { path: "/mergeWindow", handler: mergeWindow },
  { path: "/formatSchedule", handler: formatSchedule },
  { path: "/loadManifest", handler: loadManifest },
  { path: "/formatSummary", handler: formatSummary },
  { path: "/loadPayout", handler: loadPayout },
  { path: "/validateHeader", handler: validateHeader },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
