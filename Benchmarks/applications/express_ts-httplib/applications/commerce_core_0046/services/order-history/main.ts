import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { lookupOrder } from "./order_lookup";
import { rotateReceipt } from "./rotate_receipt";
import { auditDigest } from "./audit_digest";
import { exportProfile } from "./export_profile";
import { annotatePromotion } from "./annotate_promotion";
import { summarizeProfile } from "./summarize_profile";
import { mergeManifest } from "./merge_manifest";
import { loadRecord } from "./load_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupOrder", route(lookupOrder));
app.post("/rotateReceipt", route(rotateReceipt));
app.post("/auditDigest", route(auditDigest));
app.post("/exportProfile", route(exportProfile));
app.post("/annotatePromotion", route(annotatePromotion));
app.post("/summarizeProfile", route(summarizeProfile));
app.post("/mergeManifest", route(mergeManifest));
app.post("/loadRecord", route(loadRecord));

app.listen(3000, "0.0.0.0");
