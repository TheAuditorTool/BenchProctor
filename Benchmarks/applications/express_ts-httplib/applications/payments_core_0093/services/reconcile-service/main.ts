import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { runReconciliation } from "./reconcile_batch";
import { summarizeIndex } from "./summarize_index";
import { collectConfig } from "./collect_config";
import { collectDispute } from "./collect_dispute";
import { buildLedger } from "./build_ledger";
import { fetchMandate } from "./fetch_mandate";
import { formatSnapshot } from "./format_snapshot";
import { resolveWallet } from "./resolve_wallet";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runReconciliation", handler: route(runReconciliation) },
  { path: "/summarizeIndex", handler: route(summarizeIndex) },
  { path: "/collectConfig", handler: route(collectConfig) },
  { path: "/collectDispute", handler: route(collectDispute) },
  { path: "/buildLedger", handler: route(buildLedger) },
  { path: "/fetchMandate", handler: route(fetchMandate) },
  { path: "/formatSnapshot", handler: route(formatSnapshot) },
  { path: "/resolveWallet", handler: route(resolveWallet) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
