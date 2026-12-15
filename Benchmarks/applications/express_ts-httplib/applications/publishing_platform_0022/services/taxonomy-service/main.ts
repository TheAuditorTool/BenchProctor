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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/tagTaxonomy", express.Router({ mergeParams: true }).post("/", tagTaxonomy));
app.use("/buildProfile", express.Router({ mergeParams: true }).post("/", buildProfile));
app.use("/rotateTaxonomy", express.Router({ mergeParams: true }).post("/", rotateTaxonomy));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", buildManifest));
app.use("/publishBundle", express.Router({ mergeParams: true }).post("/", publishBundle));
app.use("/normalizeRecord", express.Router({ mergeParams: true }).post("/", normalizeRecord));
app.use("/verifyArticle", express.Router({ mergeParams: true }).post("/", verifyArticle));
app.use("/exportProfile", express.Router({ mergeParams: true }).post("/", exportProfile));

app.listen(3000, "0.0.0.0");
