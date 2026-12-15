import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/settleCapture", route(settleCapture));
app.post("/summarizeBundle", route(summarizeBundle));
app.post("/rotateThreshold", route(rotateThreshold));
app.post("/renderPolicy", route(renderPolicy));
app.post("/compactConfig", route(compactConfig));
app.post("/loadMandate", route(loadMandate));
app.post("/loadDispute", route(loadDispute));
app.post("/formatBatch", route(formatBatch));

app.listen(3000, "0.0.0.0");
