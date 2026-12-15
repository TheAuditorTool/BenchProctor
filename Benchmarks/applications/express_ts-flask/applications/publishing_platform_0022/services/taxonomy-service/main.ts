import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { tagTaxonomy } from "./taxonomy_tag";
import { buildProfile } from "./build_profile";
import { rotateTaxonomy } from "./rotate_taxonomy";
import { buildManifest } from "./build_manifest";
import { publishBundle } from "./publish_bundle";
import { normalizeRecord } from "./normalize_record";
import { verifyArticle } from "./verify_article";
import { exportProfile } from "./export_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/tagTaxonomy", tagTaxonomy);
app.post("/buildProfile", buildProfile);
app.post("/rotateTaxonomy", rotateTaxonomy);
app.post("/buildManifest", buildManifest);
app.post("/publishBundle", publishBundle);
app.post("/normalizeRecord", normalizeRecord);
app.post("/verifyArticle", verifyArticle);
app.post("/exportProfile", exportProfile);

app.listen(3000, "0.0.0.0");
