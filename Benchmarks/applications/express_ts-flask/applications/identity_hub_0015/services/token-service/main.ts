import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/mintToken", express.Router({ mergeParams: true }).post("/", route(mintToken)));
app.use("/summarizeReceipt", express.Router({ mergeParams: true }).post("/", route(summarizeReceipt)));
app.use("/archiveWindow", express.Router({ mergeParams: true }).post("/", route(archiveWindow)));
app.use("/validateReceipt", express.Router({ mergeParams: true }).post("/", route(validateReceipt)));
app.use("/verifyLedger", express.Router({ mergeParams: true }).post("/", route(verifyLedger)));
app.use("/exportCheckpoint", express.Router({ mergeParams: true }).post("/", route(exportCheckpoint)));
app.use("/normalizeRoster", express.Router({ mergeParams: true }).post("/", route(normalizeRoster)));
app.use("/normalizeManifest", express.Router({ mergeParams: true }).post("/", route(normalizeManifest)));

app.listen(3000, "0.0.0.0");
