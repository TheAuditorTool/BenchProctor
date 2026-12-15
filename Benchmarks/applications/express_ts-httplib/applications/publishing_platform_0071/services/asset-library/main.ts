import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { attachAsset } from "./asset_attach";
import { rotateBatch } from "./rotate_batch";
import { compactDigest } from "./compact_digest";
import { compactCheckpoint } from "./compact_checkpoint";
import { annotateSyndication } from "./annotate_syndication";
import { fetchWindow } from "./fetch_window";
import { formatCheckpoint } from "./format_checkpoint";
import { exportHeader } from "./export_header";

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
app.route("/attachAsset").post(route(attachAsset));
app.route("/rotateBatch").post(route(rotateBatch));
app.route("/compactDigest").post(route(compactDigest));
app.route("/compactCheckpoint").post(route(compactCheckpoint));
app.route("/annotateSyndication").post(route(annotateSyndication));
app.route("/fetchWindow").post(route(fetchWindow));
app.route("/formatCheckpoint").post(route(formatCheckpoint));
app.route("/exportHeader").post(route(exportHeader));

app.listen(3000, "0.0.0.0");
