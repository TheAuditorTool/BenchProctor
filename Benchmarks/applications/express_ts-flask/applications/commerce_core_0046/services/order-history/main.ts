import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupOrder", lookupOrder);
app.post("/rotateReceipt", rotateReceipt);
app.post("/auditDigest", auditDigest);
app.post("/exportProfile", exportProfile);
app.post("/annotatePromotion", annotatePromotion);
app.post("/summarizeProfile", summarizeProfile);
app.post("/mergeManifest", mergeManifest);
app.post("/loadRecord", loadRecord);

app.listen(3000, "0.0.0.0");
