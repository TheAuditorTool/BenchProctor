import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { promoteCanary } from "./canary_promote";
import { compactSummary } from "./compact_summary";
import { publishCheckpoint } from "./publish_checkpoint";
import { renderApproval } from "./render_approval";
import { loadWindow } from "./load_window";
import { normalizeRecord } from "./normalize_record";
import { annotateBatch } from "./annotate_batch";
import { publishManifest } from "./publish_manifest";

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
app.post("/promoteCanary", route(promoteCanary));
app.post("/compactSummary", route(compactSummary));
app.post("/publishCheckpoint/:id", route(publishCheckpoint));
app.post("/renderApproval", route(renderApproval));
app.post("/loadWindow", route(loadWindow));
app.post("/normalizeRecord", route(normalizeRecord));
app.post("/annotateBatch/:id", route(annotateBatch));
app.post("/publishManifest", route(publishManifest));

app.listen(3000, "0.0.0.0");
