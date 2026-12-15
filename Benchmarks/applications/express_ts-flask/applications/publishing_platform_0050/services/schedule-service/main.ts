import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { schedulePublication } from "./publish_schedule";
import { publishConfig } from "./publish_config";
import { publishDigest } from "./publish_digest";
import { verifyReport } from "./verify_report";
import { exportArticle } from "./export_article";
import { mergeHeader } from "./merge_header";
import { publishArticle } from "./publish_article";
import { pruneBatch } from "./prune_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/schedulePublication", express.Router({ mergeParams: true }).post("/", route(schedulePublication)));
app.use("/publishConfig", express.Router({ mergeParams: true }).post("/", route(publishConfig)));
app.use("/publishDigest", express.Router({ mergeParams: true }).post("/", route(publishDigest)));
app.use("/verifyReport", express.Router({ mergeParams: true }).post("/", route(verifyReport)));
app.use("/exportArticle", express.Router({ mergeParams: true }).post("/", route(exportArticle)));
app.use("/mergeHeader/:id", express.Router({ mergeParams: true }).post("/", route(mergeHeader)));
app.use("/publishArticle", express.Router({ mergeParams: true }).post("/", route(publishArticle)));
app.use("/pruneBatch", express.Router({ mergeParams: true }).post("/", route(pruneBatch)));

app.listen(3000, "0.0.0.0");
