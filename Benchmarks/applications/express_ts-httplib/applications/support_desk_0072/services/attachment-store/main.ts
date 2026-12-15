import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { storeAttachment } from "./attachment_store";
import { normalizeIndex } from "./normalize_index";
import { formatPolicy } from "./format_policy";
import { collectReceipt } from "./collect_receipt";
import { fetchRecord } from "./fetch_record";
import { summarizeWindow } from "./summarize_window";
import { annotateHeader } from "./annotate_header";
import { renderLedger } from "./render_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/storeAttachment", express.Router({ mergeParams: true }).post("/", storeAttachment));
app.use("/normalizeIndex", express.Router({ mergeParams: true }).post("/", normalizeIndex));
app.use("/formatPolicy", express.Router({ mergeParams: true }).post("/", formatPolicy));
app.use("/collectReceipt", express.Router({ mergeParams: true }).post("/", collectReceipt));
app.use("/fetchRecord", express.Router({ mergeParams: true }).post("/", fetchRecord));
app.use("/summarizeWindow", express.Router({ mergeParams: true }).post("/", summarizeWindow));
app.use("/annotateHeader", express.Router({ mergeParams: true }).post("/", annotateHeader));
app.use("/renderLedger", express.Router({ mergeParams: true }).post("/", renderLedger));

app.listen(3000, "0.0.0.0");
