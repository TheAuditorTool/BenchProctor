import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { uploadAsset } from "./asset_upload";
import { compactAsset } from "./compact_asset";
import { annotateAsset } from "./annotate_asset";
import { verifyLedger } from "./verify_ledger";
import { annotatePolicy } from "./annotate_policy";
import { archiveProfile } from "./archive_profile";
import { validateAsset } from "./validate_asset";
import { mergeCaption } from "./merge_caption";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadAsset", uploadAsset);
app.post("/compactAsset", compactAsset);
app.post("/annotateAsset", annotateAsset);
app.post("/verifyLedger", verifyLedger);
app.post("/annotatePolicy", annotatePolicy);
app.post("/archiveProfile", archiveProfile);
app.post("/validateAsset", validateAsset);
app.post("/mergeCaption", mergeCaption);

app.listen(3000, "0.0.0.0");
