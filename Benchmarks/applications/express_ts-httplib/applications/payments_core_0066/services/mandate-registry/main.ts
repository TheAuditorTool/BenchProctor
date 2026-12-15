import express, { Request, Response } from "express";
import session from "express-session";

import { registerMandate } from "./mandate_register";
import { fetchReceipt } from "./fetch_receipt";
import { loadLedger } from "./load_ledger";
import { verifyConfig } from "./verify_config";
import { normalizeManifest } from "./normalize_manifest";
import { enrichRecord } from "./enrich_record";
import { summarizeHeader } from "./summarize_header";
import { annotateDigest } from "./annotate_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/registerMandate", express.Router({ mergeParams: true }).post("/", registerMandate));
app.use("/fetchReceipt", express.Router({ mergeParams: true }).post("/", fetchReceipt));
app.use("/loadLedger", express.Router({ mergeParams: true }).post("/", loadLedger));
app.use("/verifyConfig/:id", express.Router({ mergeParams: true }).post("/", verifyConfig));
app.use("/normalizeManifest", express.Router({ mergeParams: true }).post("/", normalizeManifest));
app.use("/enrichRecord", express.Router({ mergeParams: true }).post("/", enrichRecord));
app.use("/summarizeHeader", express.Router({ mergeParams: true }).post("/", summarizeHeader));
app.use("/annotateDigest", express.Router({ mergeParams: true }).post("/", annotateDigest));

app.listen(3000, "0.0.0.0");
