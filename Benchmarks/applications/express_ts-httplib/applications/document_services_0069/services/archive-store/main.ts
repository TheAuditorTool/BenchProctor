import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { storeArchive } from "./archive_store";
import { verifyRedaction } from "./verify_redaction";
import { annotateThreshold } from "./annotate_threshold";
import { mergeWindow } from "./merge_window";
import { loadSnapshot } from "./load_snapshot";
import { exportReport } from "./export_report";
import { enrichThreshold } from "./enrich_threshold";
import { validateCheckpoint } from "./validate_checkpoint";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/storeArchive", route(storeArchive));
app.post("/verifyRedaction", route(verifyRedaction));
app.post("/annotateThreshold", route(annotateThreshold));
app.post("/mergeWindow", route(mergeWindow));
app.post("/loadSnapshot", route(loadSnapshot));
app.post("/exportReport", route(exportReport));
app.post("/enrichThreshold", route(enrichThreshold));
app.post("/validateCheckpoint", route(validateCheckpoint));

app.listen(3000, "0.0.0.0");
