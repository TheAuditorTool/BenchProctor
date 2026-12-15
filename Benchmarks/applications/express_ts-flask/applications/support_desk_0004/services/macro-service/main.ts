import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { applyMacro } from "./macro_apply";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { renderBatch } from "./render_batch";
import { compactSnapshot } from "./compact_snapshot";
import { formatLedger } from "./format_ledger";
import { compactReport } from "./compact_report";
import { normalizeTicket } from "./normalize_ticket";
import { normalizeRecord } from "./normalize_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/applyMacro").post(route(applyMacro));
app.route("/summarizeCheckpoint").post(route(summarizeCheckpoint));
app.route("/renderBatch").post(route(renderBatch));
app.route("/compactSnapshot").post(route(compactSnapshot));
app.route("/formatLedger").post(route(formatLedger));
app.route("/compactReport").post(route(compactReport));
app.route("/normalizeTicket").post(route(normalizeTicket));
app.route("/normalizeRecord").post(route(normalizeRecord));

app.listen(3000, "0.0.0.0");
