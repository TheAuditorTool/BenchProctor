import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/acceptWebhook", express.Router({ mergeParams: true }).post("/", acceptWebhook));
app.use("/rotateReport", express.Router({ mergeParams: true }).post("/", rotateReport));
app.use("/buildLedger", express.Router({ mergeParams: true }).post("/", buildLedger));
app.use("/resolveWindow", express.Router({ mergeParams: true }).post("/", resolveWindow));
app.use("/fetchRoster", express.Router({ mergeParams: true }).post("/", fetchRoster));
app.use("/enrichMapping", express.Router({ mergeParams: true }).post("/", enrichMapping));
app.use("/rotateWebhook", express.Router({ mergeParams: true }).post("/", rotateWebhook));
app.use("/collectMapping", express.Router({ mergeParams: true }).post("/", collectMapping));

app.listen(3000, "0.0.0.0");
