import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { createTicket } from "./ticket_create";
import { exportMacro } from "./export_macro";
import { exportConfig } from "./export_config";
import { summarizeMacro } from "./summarize_macro";
import { verifyMacro } from "./verify_macro";
import { enrichBatch } from "./enrich_batch";
import { formatRecord } from "./format_record";
import { pruneConfig } from "./prune_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/createTicket", express.Router({ mergeParams: true }).post("/", createTicket));
app.use("/exportMacro", express.Router({ mergeParams: true }).post("/", exportMacro));
app.use("/exportConfig", express.Router({ mergeParams: true }).post("/", exportConfig));
app.use("/summarizeMacro", express.Router({ mergeParams: true }).post("/", summarizeMacro));
app.use("/verifyMacro", express.Router({ mergeParams: true }).post("/", verifyMacro));
app.use("/enrichBatch", express.Router({ mergeParams: true }).post("/", enrichBatch));
app.use("/formatRecord", express.Router({ mergeParams: true }).post("/", formatRecord));
app.use("/pruneConfig", express.Router({ mergeParams: true }).post("/", pruneConfig));

app.listen(3000, "0.0.0.0");
