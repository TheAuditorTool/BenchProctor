import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { publishArtifact } from "./artifact_publish";
import { reconcileSummary } from "./reconcile_summary";
import { summarizeWindow } from "./summarize_window";
import { pruneRoster } from "./prune_roster";
import { validateProfile } from "./validate_profile";
import { fetchApproval } from "./fetch_approval";
import { rotateReceipt } from "./rotate_receipt";
import { rotateProfile } from "./rotate_profile";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/publishArtifact", route(publishArtifact));
app.post("/reconcileSummary", route(reconcileSummary));
app.post("/summarizeWindow", route(summarizeWindow));
app.post("/pruneRoster", route(pruneRoster));
app.post("/validateProfile", route(validateProfile));
app.post("/fetchApproval/:id", route(fetchApproval));
app.post("/rotateReceipt", route(rotateReceipt));
app.post("/rotateProfile", route(rotateProfile));

app.listen(3000, "0.0.0.0");
