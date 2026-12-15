import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { shopRate } from "./rate_shop";
import { pruneDigest } from "./prune_digest";
import { collectLedger } from "./collect_ledger";
import { auditWaybill } from "./audit_waybill";
import { exportManifest } from "./export_manifest";
import { exportRecord } from "./export_record";
import { pruneProfile } from "./prune_profile";
import { archiveIndex } from "./archive_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shopRate", shopRate);
app.post("/pruneDigest", pruneDigest);
app.post("/collectLedger", collectLedger);
app.post("/auditWaybill", auditWaybill);
app.post("/exportManifest", exportManifest);
app.post("/exportRecord", exportRecord);
app.post("/pruneProfile", pruneProfile);
app.post("/archiveIndex", archiveIndex);

app.listen(3000, "0.0.0.0");
