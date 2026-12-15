import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { runReconciliation } from "./reconcile_batch";
import { renderRecord } from "./render_record";
import { loadHeader } from "./load_header";
import { fetchReceipt } from "./fetch_receipt";
import { renderManifest } from "./render_manifest";
import { fetchBundle } from "./fetch_bundle";
import { buildReceipt } from "./build_receipt";
import { reconcileSummary } from "./reconcile_summary";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/runReconciliation", express.Router({ mergeParams: true }).post("/", runReconciliation));
app.use("/renderRecord", express.Router({ mergeParams: true }).post("/", renderRecord));
app.use("/loadHeader", express.Router({ mergeParams: true }).post("/", loadHeader));
app.use("/fetchReceipt", express.Router({ mergeParams: true }).post("/", fetchReceipt));
app.use("/renderManifest", express.Router({ mergeParams: true }).post("/", renderManifest));
app.use("/fetchBundle", express.Router({ mergeParams: true }).post("/", fetchBundle));
app.use("/buildReceipt", express.Router({ mergeParams: true }).post("/", buildReceipt));
app.use("/reconcileSummary", express.Router({ mergeParams: true }).post("/", reconcileSummary));

app.listen(3000, "0.0.0.0");
