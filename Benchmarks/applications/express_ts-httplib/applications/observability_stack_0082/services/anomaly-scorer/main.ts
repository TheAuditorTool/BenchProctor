import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { scoreAnomaly } from "./anomaly_score";
import { exportReceipt } from "./export_receipt";
import { exportMetric } from "./export_metric";
import { renderThreshold } from "./render_threshold";
import { collectSummary } from "./collect_summary";
import { collectIndex } from "./collect_index";
import { compactCheckpoint } from "./compact_checkpoint";
import { loadBundle } from "./load_bundle";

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
app.use("/scoreAnomaly", express.Router({ mergeParams: true }).post("/", route(scoreAnomaly)));
app.use("/exportReceipt", express.Router({ mergeParams: true }).post("/", route(exportReceipt)));
app.use("/exportMetric", express.Router({ mergeParams: true }).post("/", route(exportMetric)));
app.use("/renderThreshold", express.Router({ mergeParams: true }).post("/", route(renderThreshold)));
app.use("/collectSummary", express.Router({ mergeParams: true }).post("/", route(collectSummary)));
app.use("/collectIndex", express.Router({ mergeParams: true }).post("/", route(collectIndex)));
app.use("/compactCheckpoint", express.Router({ mergeParams: true }).post("/", route(compactCheckpoint)));
app.use("/loadBundle", express.Router({ mergeParams: true }).post("/", route(loadBundle)));

app.listen(3000, "0.0.0.0");
