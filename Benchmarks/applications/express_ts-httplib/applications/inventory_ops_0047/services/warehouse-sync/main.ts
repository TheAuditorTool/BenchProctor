import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { syncWarehouse } from "./warehouse_sync";
import { exportCheckpoint } from "./export_checkpoint";
import { normalizePolicy } from "./normalize_policy";
import { exportSummary } from "./export_summary";
import { resolveStock } from "./resolve_stock";
import { renderHeader } from "./render_header";
import { formatStock } from "./format_stock";
import { buildBatch } from "./build_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/syncWarehouse", express.Router({ mergeParams: true }).post("/", syncWarehouse));
app.use("/exportCheckpoint", express.Router({ mergeParams: true }).post("/", exportCheckpoint));
app.use("/normalizePolicy", express.Router({ mergeParams: true }).post("/", normalizePolicy));
app.use("/exportSummary", express.Router({ mergeParams: true }).post("/", exportSummary));
app.use("/resolveStock", express.Router({ mergeParams: true }).post("/", resolveStock));
app.use("/renderHeader/:id", express.Router({ mergeParams: true }).post("/", renderHeader));
app.use("/formatStock", express.Router({ mergeParams: true }).post("/", formatStock));
app.use("/buildBatch", express.Router({ mergeParams: true }).post("/", buildBatch));

app.listen(3000, "0.0.0.0");
