import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { composeTemplate } from "./template_compose";
import { validateManifest } from "./validate_manifest";
import { collectReceipt } from "./collect_receipt";
import { archiveCheckpoint } from "./archive_checkpoint";
import { verifySnapshot } from "./verify_snapshot";
import { publishReport } from "./publish_report";
import { collectCheckpoint } from "./collect_checkpoint";
import { collectHeader } from "./collect_header";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/composeTemplate").post(route(composeTemplate));
app.route("/validateManifest").post(route(validateManifest));
app.route("/collectReceipt").post(route(collectReceipt));
app.route("/archiveCheckpoint").post(route(archiveCheckpoint));
app.route("/verifySnapshot").post(route(verifySnapshot));
app.route("/publishReport").post(route(publishReport));
app.route("/collectCheckpoint").post(route(collectCheckpoint));
app.route("/collectHeader").post(route(collectHeader));

app.listen(3000, "0.0.0.0");
