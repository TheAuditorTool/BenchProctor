import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { dispatchDelivery } from "./delivery_dispatch";
import { collectIndex } from "./collect_index";
import { collectRoster } from "./collect_roster";
import { normalizeManifest } from "./normalize_manifest";
import { enrichBundle } from "./enrich_bundle";
import { loadCheckpoint } from "./load_checkpoint";
import { publishSnapshot } from "./publish_snapshot";
import { compactWindow } from "./compact_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/dispatchDelivery", express.Router({ mergeParams: true }).post("/", dispatchDelivery));
app.use("/collectIndex", express.Router({ mergeParams: true }).post("/", collectIndex));
app.use("/collectRoster", express.Router({ mergeParams: true }).post("/", collectRoster));
app.use("/normalizeManifest", express.Router({ mergeParams: true }).post("/", normalizeManifest));
app.use("/enrichBundle", express.Router({ mergeParams: true }).post("/", enrichBundle));
app.use("/loadCheckpoint", express.Router({ mergeParams: true }).post("/", loadCheckpoint));
app.use("/publishSnapshot", express.Router({ mergeParams: true }).post("/", publishSnapshot));
app.use("/compactWindow", express.Router({ mergeParams: true }).post("/", compactWindow));

app.listen(3000, "0.0.0.0");
