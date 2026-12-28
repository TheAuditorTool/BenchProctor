import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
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
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/uploadAsset", express.Router({ mergeParams: true }).post("/", route(uploadAsset)));
app.use("/compactAsset", express.Router({ mergeParams: true }).post("/", route(compactAsset)));
app.use("/annotateAsset", express.Router({ mergeParams: true }).post("/", route(annotateAsset)));
app.use("/verifyLedger", express.Router({ mergeParams: true }).post("/", route(verifyLedger)));
app.use("/annotatePolicy", express.Router({ mergeParams: true }).post("/", route(annotatePolicy)));
app.use("/archiveProfile", express.Router({ mergeParams: true }).post("/", route(archiveProfile)));
app.use("/validateAsset", express.Router({ mergeParams: true }).post("/", route(validateAsset)));
app.use("/mergeCaption", express.Router({ mergeParams: true }).post("/", route(mergeCaption)));

app.listen(3000, "0.0.0.0");
