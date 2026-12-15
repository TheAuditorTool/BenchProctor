import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { applyWatermark } from "./watermark_apply";
import { buildProfile } from "./build_profile";
import { renderAsset } from "./render_asset";
import { mergeWindow } from "./merge_window";
import { enrichRendition } from "./enrich_rendition";
import { compactLedger } from "./compact_ledger";
import { formatConfig } from "./format_config";
import { loadDigest } from "./load_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/applyWatermark", applyWatermark);
app.post("/buildProfile", buildProfile);
app.post("/renderAsset", renderAsset);
app.post("/mergeWindow", mergeWindow);
app.post("/enrichRendition", enrichRendition);
app.post("/compactLedger", compactLedger);
app.post("/formatConfig", formatConfig);
app.post("/loadDigest", loadDigest);

app.listen(3000, "0.0.0.0");
