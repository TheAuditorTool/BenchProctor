import express, { Request, Response } from "express";
import session from "express-session";

import { requestApproval } from "./approval_request";
import { fetchManifest } from "./fetch_manifest";
import { renderBatch } from "./render_batch";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { formatReport } from "./format_report";
import { resolveHeader } from "./resolve_header";
import { formatSnapshot } from "./format_snapshot";
import { annotateIndex } from "./annotate_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/requestApproval", express.Router({ mergeParams: true }).post("/", requestApproval));
app.use("/fetchManifest", express.Router({ mergeParams: true }).post("/", fetchManifest));
app.use("/renderBatch/:id", express.Router({ mergeParams: true }).post("/", renderBatch));
app.use("/summarizeCheckpoint", express.Router({ mergeParams: true }).post("/", summarizeCheckpoint));
app.use("/formatReport", express.Router({ mergeParams: true }).post("/", formatReport));
app.use("/resolveHeader", express.Router({ mergeParams: true }).post("/", resolveHeader));
app.use("/formatSnapshot", express.Router({ mergeParams: true }).post("/", formatSnapshot));
app.use("/annotateIndex/:id", express.Router({ mergeParams: true }).post("/", annotateIndex));

app.listen(3000, "0.0.0.0");
