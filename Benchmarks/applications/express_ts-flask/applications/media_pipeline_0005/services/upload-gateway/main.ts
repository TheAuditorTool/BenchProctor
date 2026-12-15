import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadAsset", uploadAsset);
app.post("/validateThreshold", validateThreshold);
app.post("/collectBundle", collectBundle);
app.post("/loadRecord", loadRecord);
app.post("/compactWindow", compactWindow);
app.post("/rotatePolicy", rotatePolicy);
app.post("/buildProfile", buildProfile);
app.post("/validateBundle/:id", validateBundle);

app.listen(3000, "0.0.0.0");
