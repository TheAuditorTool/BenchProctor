import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { fetchSecret } from "./secret_fetch";
import { loadTenant } from "./load_tenant";
import { enrichHeader } from "./enrich_header";
import { loadDigest } from "./load_digest";
import { fetchReceipt } from "./fetch_receipt";
import { resolveFlag } from "./resolve_flag";
import { pruneSchedule } from "./prune_schedule";
import { exportLedger } from "./export_ledger";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/fetchSecret", fetchSecret);
app.post("/loadTenant", loadTenant);
app.post("/enrichHeader", enrichHeader);
app.post("/loadDigest", loadDigest);
app.post("/fetchReceipt", fetchReceipt);
app.post("/resolveFlag", resolveFlag);
app.post("/pruneSchedule", pruneSchedule);
app.post("/exportLedger", exportLedger);

app.listen(3000, "0.0.0.0");
