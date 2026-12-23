import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { publishArtifact } from "./artifact_publish";
import { reconcileSummary } from "./reconcile_summary";
import { summarizeWindow } from "./summarize_window";
import { exportRoster } from "./export_roster";
import { verifyDigest } from "./verify_digest";
import { renderDigest } from "./render_digest";
import { summarizeRelease } from "./summarize_release";
import { summarizeApproval } from "./summarize_approval";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/publishArtifact", express.Router({ mergeParams: true }).post("/", publishArtifact));
app.use("/reconcileSummary", express.Router({ mergeParams: true }).post("/", reconcileSummary));
app.use("/summarizeWindow", express.Router({ mergeParams: true }).post("/", summarizeWindow));
app.use("/exportRoster", express.Router({ mergeParams: true }).post("/", exportRoster));
app.use("/verifyDigest", express.Router({ mergeParams: true }).post("/", verifyDigest));
app.use("/renderDigest", express.Router({ mergeParams: true }).post("/", renderDigest));
app.use("/summarizeRelease", express.Router({ mergeParams: true }).post("/", summarizeRelease));
app.use("/summarizeApproval", express.Router({ mergeParams: true }).post("/", summarizeApproval));

app.listen(3000, "0.0.0.0");
