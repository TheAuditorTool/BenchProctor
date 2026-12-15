import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { mintToken } from "./token_mint";
import { summarizeReceipt } from "./summarize_receipt";
import { archiveWindow } from "./archive_window";
import { validateReceipt } from "./validate_receipt";
import { verifyLedger } from "./verify_ledger";
import { exportCheckpoint } from "./export_checkpoint";
import { normalizeRoster } from "./normalize_roster";
import { normalizeManifest } from "./normalize_manifest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/mintToken", handler: route(mintToken) },
  { path: "/summarizeReceipt", handler: route(summarizeReceipt) },
  { path: "/archiveWindow", handler: route(archiveWindow) },
  { path: "/validateReceipt", handler: route(validateReceipt) },
  { path: "/verifyLedger", handler: route(verifyLedger) },
  { path: "/exportCheckpoint/:id", handler: route(exportCheckpoint) },
  { path: "/normalizeRoster", handler: route(normalizeRoster) },
  { path: "/normalizeManifest", handler: route(normalizeManifest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
