import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { renderThumbnail } from "./thumbnail_render";
import { enrichStream } from "./enrich_stream";
import { loadWindow } from "./load_window";
import { enrichCaption } from "./enrich_caption";
import { rotateLedger } from "./rotate_ledger";
import { auditReport } from "./audit_report";
import { formatBatch } from "./format_batch";
import { annotateConfig } from "./annotate_config";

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
app.post("/renderThumbnail", renderThumbnail);
app.post("/enrichStream", enrichStream);
app.post("/loadWindow", loadWindow);
app.post("/enrichCaption", enrichCaption);
app.post("/rotateLedger", rotateLedger);
app.post("/auditReport", auditReport);
app.post("/formatBatch", formatBatch);
app.post("/annotateConfig", annotateConfig);

app.listen(3000, "0.0.0.0");
