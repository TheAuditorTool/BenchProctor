import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runSettlement", runSettlement);
app.post("/loadConfig", loadConfig);
app.post("/publishProfile", publishProfile);
app.post("/compactThreshold", compactThreshold);
app.post("/enrichCheckpoint", enrichCheckpoint);
app.post("/renderWindow", renderWindow);
app.post("/resolveReceipt", resolveReceipt);
app.post("/fetchConfig", fetchConfig);

app.listen(3000, "0.0.0.0");
