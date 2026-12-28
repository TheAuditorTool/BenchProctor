import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { trackPresence } from "./presence_track";
import { fetchHeader } from "./fetch_header";
import { fetchSummary } from "./fetch_summary";
import { auditProfile } from "./audit_profile";
import { summarizeManifest } from "./summarize_manifest";
import { buildWindow } from "./build_window";
import { archiveReceipt } from "./archive_receipt";
import { collectIndex } from "./collect_index";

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
app.route("/trackPresence").post(route(trackPresence));
app.route("/fetchHeader").post(route(fetchHeader));
app.route("/fetchSummary").post(route(fetchSummary));
app.route("/auditProfile").post(route(auditProfile));
app.route("/summarizeManifest").post(route(summarizeManifest));
app.route("/buildWindow").post(route(buildWindow));
app.route("/archiveReceipt").post(route(archiveReceipt));
app.route("/collectIndex").post(route(collectIndex));

app.listen(3000, "0.0.0.0");
