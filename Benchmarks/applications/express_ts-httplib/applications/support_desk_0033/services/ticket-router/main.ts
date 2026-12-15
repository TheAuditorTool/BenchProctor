import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { routeTicket } from "./ticket_route";
import { compactCheckpoint } from "./compact_checkpoint";
import { resolveRoster } from "./resolve_roster";
import { mergeMacro } from "./merge_macro";
import { auditRoster } from "./audit_roster";
import { normalizeConfig } from "./normalize_config";
import { archiveReceipt } from "./archive_receipt";
import { summarizeLedger } from "./summarize_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeTicket", routeTicket);
app.post("/compactCheckpoint", compactCheckpoint);
app.post("/resolveRoster", resolveRoster);
app.post("/mergeMacro", mergeMacro);
app.post("/auditRoster", auditRoster);
app.post("/normalizeConfig", normalizeConfig);
app.post("/archiveReceipt", archiveReceipt);
app.post("/summarizeLedger", summarizeLedger);

app.listen(3000, "0.0.0.0");
