import express, { Request, Response } from "express";
import session from "express-session";

import { uploadAsset } from "./asset_upload";
import { validateThreshold } from "./validate_threshold";
import { collectBundle } from "./collect_bundle";
import { loadRecord } from "./load_record";
import { compactWindow } from "./compact_window";
import { rotatePolicy } from "./rotate_policy";
import { buildProfile } from "./build_profile";
import { validateBundle } from "./validate_bundle";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/uploadAsset", express.Router({ mergeParams: true }).post("/", uploadAsset));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", validateThreshold));
app.use("/collectBundle", express.Router({ mergeParams: true }).post("/", collectBundle));
app.use("/loadRecord", express.Router({ mergeParams: true }).post("/", loadRecord));
app.use("/compactWindow", express.Router({ mergeParams: true }).post("/", compactWindow));
app.use("/rotatePolicy", express.Router({ mergeParams: true }).post("/", rotatePolicy));
app.use("/buildProfile", express.Router({ mergeParams: true }).post("/", buildProfile));
app.use("/validateBundle", express.Router({ mergeParams: true }).post("/", validateBundle));

app.listen(3000, "0.0.0.0");
