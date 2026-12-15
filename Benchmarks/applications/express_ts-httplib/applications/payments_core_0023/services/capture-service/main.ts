import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { settleCapture } from "./capture_settle";
import { summarizeBundle } from "./summarize_bundle";
import { rotateThreshold } from "./rotate_threshold";
import { renderPolicy } from "./render_policy";
import { compactConfig } from "./compact_config";
import { loadMandate } from "./load_mandate";
import { loadDispute } from "./load_dispute";
import { formatBatch } from "./format_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/settleCapture", express.Router({ mergeParams: true }).post("/", settleCapture));
app.use("/summarizeBundle", express.Router({ mergeParams: true }).post("/", summarizeBundle));
app.use("/rotateThreshold", express.Router({ mergeParams: true }).post("/", rotateThreshold));
app.use("/renderPolicy", express.Router({ mergeParams: true }).post("/", renderPolicy));
app.use("/compactConfig", express.Router({ mergeParams: true }).post("/", compactConfig));
app.use("/loadMandate", express.Router({ mergeParams: true }).post("/", loadMandate));
app.use("/loadDispute", express.Router({ mergeParams: true }).post("/", loadDispute));
app.use("/formatBatch", express.Router({ mergeParams: true }).post("/", formatBatch));

app.listen(3000, "0.0.0.0");
