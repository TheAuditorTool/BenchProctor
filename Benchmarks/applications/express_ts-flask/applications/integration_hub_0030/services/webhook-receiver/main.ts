import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { acceptWebhook } from "./webhook_accept";
import { rotateReport } from "./rotate_report";
import { buildLedger } from "./build_ledger";
import { resolveWindow } from "./resolve_window";
import { fetchRoster } from "./fetch_roster";
import { enrichMapping } from "./enrich_mapping";
import { rotateWebhook } from "./rotate_webhook";
import { collectMapping } from "./collect_mapping";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/acceptWebhook").post(route(acceptWebhook));
app.route("/rotateReport").post(route(rotateReport));
app.route("/buildLedger").post(route(buildLedger));
app.route("/resolveWindow").post(route(resolveWindow));
app.route("/fetchRoster").post(route(fetchRoster));
app.route("/enrichMapping").post(route(enrichMapping));
app.route("/rotateWebhook").post(route(rotateWebhook));
app.route("/collectMapping").post(route(collectMapping));

app.listen(3000, "0.0.0.0");
