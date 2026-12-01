import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { runSettlement } from "./settlement_batch";
import { loadConfig } from "./load_config";
import { publishProfile } from "./publish_profile";
import { compactThreshold } from "./compact_threshold";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { renderWindow } from "./render_window";
import { resolveReceipt } from "./resolve_receipt";
import { fetchConfig } from "./fetch_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runSettlement", route(runSettlement));
app.post("/loadConfig", route(loadConfig));
app.post("/publishProfile", route(publishProfile));
app.post("/compactThreshold", route(compactThreshold));
app.post("/enrichCheckpoint", route(enrichCheckpoint));
app.post("/renderWindow", route(renderWindow));
app.post("/resolveReceipt", route(resolveReceipt));
app.post("/fetchConfig", route(fetchConfig));

app.listen(3000, "0.0.0.0");
