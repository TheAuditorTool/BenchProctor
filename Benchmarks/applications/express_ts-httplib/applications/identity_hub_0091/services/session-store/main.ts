import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { createSession } from "./session_create";
import { resolveThreshold } from "./resolve_threshold";
import { summarizeSession } from "./summarize_session";
import { archiveReceipt } from "./archive_receipt";
import { loadIndex } from "./load_index";
import { verifyToken } from "./verify_token";
import { formatRoster } from "./format_roster";
import { summarizeManifest } from "./summarize_manifest";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/createSession").post(route(createSession));
app.route("/resolveThreshold").post(route(resolveThreshold));
app.route("/summarizeSession").post(route(summarizeSession));
app.route("/archiveReceipt").post(route(archiveReceipt));
app.route("/loadIndex").post(route(loadIndex));
app.route("/verifyToken").post(route(verifyToken));
app.route("/formatRoster").post(route(formatRoster));
app.route("/summarizeManifest").post(route(summarizeManifest));

app.listen(3000, "0.0.0.0");
