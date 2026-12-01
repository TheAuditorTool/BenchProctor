import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { checkSla } from "./sla_check";
import { resolveEscalation } from "./resolve_escalation";
import { auditReceipt } from "./audit_receipt";
import { loadReceipt } from "./load_receipt";
import { buildManifest } from "./build_manifest";
import { normalizeMacro } from "./normalize_macro";
import { exportBundle } from "./export_bundle";
import { mergeBundle } from "./merge_bundle";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/checkSla", checkSla);
app.post("/resolveEscalation", resolveEscalation);
app.post("/auditReceipt", auditReceipt);
app.post("/loadReceipt", loadReceipt);
app.post("/buildManifest", buildManifest);
app.post("/normalizeMacro", normalizeMacro);
app.post("/exportBundle", exportBundle);
app.post("/mergeBundle", mergeBundle);

app.listen(3000, "0.0.0.0");
