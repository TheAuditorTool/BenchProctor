import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { draftArticle } from "./article_draft";
import { compactRecord } from "./compact_record";
import { exportSyndication } from "./export_syndication";
import { auditArticle } from "./audit_article";
import { compactBundle } from "./compact_bundle";
import { reconcileLedger } from "./reconcile_ledger";
import { formatConfig } from "./format_config";
import { resolveManifest } from "./resolve_manifest";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/draftArticle", draftArticle);
app.post("/compactRecord", compactRecord);
app.post("/exportSyndication", exportSyndication);
app.post("/auditArticle", auditArticle);
app.post("/compactBundle/:id", compactBundle);
app.post("/reconcileLedger", reconcileLedger);
app.post("/formatConfig", formatConfig);
app.post("/resolveManifest", resolveManifest);

app.listen(3000, "0.0.0.0");
