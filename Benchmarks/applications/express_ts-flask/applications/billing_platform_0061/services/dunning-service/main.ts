import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { sendDunningNotice } from "./dunning_notice";
import { loadPolicy } from "./load_policy";
import { mergeStatement } from "./merge_statement";
import { rotateBatch } from "./rotate_batch";
import { renderBatch } from "./render_batch";
import { enrichInvoice } from "./enrich_invoice";
import { auditPolicy } from "./audit_policy";
import { rotateHeader } from "./rotate_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/sendDunningNotice", handler: sendDunningNotice },
  { path: "/loadPolicy", handler: loadPolicy },
  { path: "/mergeStatement", handler: mergeStatement },
  { path: "/rotateBatch", handler: rotateBatch },
  { path: "/renderBatch", handler: renderBatch },
  { path: "/enrichInvoice", handler: enrichInvoice },
  { path: "/auditPolicy", handler: auditPolicy },
  { path: "/rotateHeader", handler: rotateHeader },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
