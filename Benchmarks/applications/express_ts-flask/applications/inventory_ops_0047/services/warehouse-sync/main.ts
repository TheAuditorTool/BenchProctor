import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/syncWarehouse", express.Router({ mergeParams: true }).post("/", route(syncWarehouse)));
app.use("/exportCheckpoint", express.Router({ mergeParams: true }).post("/", route(exportCheckpoint)));
app.use("/normalizePolicy", express.Router({ mergeParams: true }).post("/", route(normalizePolicy)));
app.use("/exportSummary", express.Router({ mergeParams: true }).post("/", route(exportSummary)));
app.use("/resolveStock", express.Router({ mergeParams: true }).post("/", route(resolveStock)));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", route(renderHeader)));
app.use("/formatStock", express.Router({ mergeParams: true }).post("/", route(formatStock)));
app.use("/buildBatch", express.Router({ mergeParams: true }).post("/", route(buildBatch)));

app.listen(3000, "0.0.0.0");
