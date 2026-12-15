import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { requestReturn } from "./return_request";
import { enrichOrder } from "./enrich_order";
import { collectHeader } from "./collect_header";
import { mergeIndex } from "./merge_index";
import { renderLedger } from "./render_ledger";
import { verifyBatch } from "./verify_batch";
import { mergeSchedule } from "./merge_schedule";
import { renderRoster } from "./render_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/requestReturn").post(route(requestReturn));
app.route("/enrichOrder").post(route(enrichOrder));
app.route("/collectHeader").post(route(collectHeader));
app.route("/mergeIndex").post(route(mergeIndex));
app.route("/renderLedger").post(route(renderLedger));
app.route("/verifyBatch").post(route(verifyBatch));
app.route("/mergeSchedule").post(route(mergeSchedule));
app.route("/renderRoster").post(route(renderRoster));

app.listen(3000, "0.0.0.0");
