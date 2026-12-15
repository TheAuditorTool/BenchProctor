import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { openDispute } from "./dispute_open";
import { verifyWindow } from "./verify_window";
import { verifyIndex } from "./verify_index";
import { buildDigest } from "./build_digest";
import { annotateMandate } from "./annotate_mandate";
import { exportConfig } from "./export_config";
import { resolvePayout } from "./resolve_payout";
import { verifyReceipt } from "./verify_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/openDispute", express.Router({ mergeParams: true }).post("/", route(openDispute)));
app.use("/verifyWindow", express.Router({ mergeParams: true }).post("/", route(verifyWindow)));
app.use("/verifyIndex", express.Router({ mergeParams: true }).post("/", route(verifyIndex)));
app.use("/buildDigest", express.Router({ mergeParams: true }).post("/", route(buildDigest)));
app.use("/annotateMandate", express.Router({ mergeParams: true }).post("/", route(annotateMandate)));
app.use("/exportConfig", express.Router({ mergeParams: true }).post("/", route(exportConfig)));
app.use("/resolvePayout", express.Router({ mergeParams: true }).post("/", route(resolvePayout)));
app.use("/verifyReceipt", express.Router({ mergeParams: true }).post("/", route(verifyReceipt)));

app.listen(3000, "0.0.0.0");
