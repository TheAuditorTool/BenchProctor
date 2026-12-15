import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { queueRetry } from "./retry_queue";
import { publishCheckpoint } from "./publish_checkpoint";
import { compactLedger } from "./compact_ledger";
import { exportSnapshot } from "./export_snapshot";
import { fetchIndex } from "./fetch_index";
import { auditConnector } from "./audit_connector";
import { formatConfig } from "./format_config";
import { summarizeRecord } from "./summarize_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/queueRetry", handler: queueRetry },
  { path: "/publishCheckpoint", handler: publishCheckpoint },
  { path: "/compactLedger", handler: compactLedger },
  { path: "/exportSnapshot", handler: exportSnapshot },
  { path: "/fetchIndex/:id", handler: fetchIndex },
  { path: "/auditConnector", handler: auditConnector },
  { path: "/formatConfig", handler: formatConfig },
  { path: "/summarizeRecord", handler: summarizeRecord },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
