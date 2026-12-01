import express, { Request, Response } from "express";
import session from "express-session";

import { lookupSku } from "./sku_lookup";
import { publishRecord } from "./publish_record";
import { loadProfile } from "./load_profile";
import { validateReceipt } from "./validate_receipt";
import { publishManifest } from "./publish_manifest";
import { enrichReceipt } from "./enrich_receipt";
import { pruneStock } from "./prune_stock";
import { pruneConfig } from "./prune_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupSku", lookupSku);
app.post("/publishRecord", publishRecord);
app.post("/loadProfile", loadProfile);
app.post("/validateReceipt/:id", validateReceipt);
app.post("/publishManifest", publishManifest);
app.post("/enrichReceipt", enrichReceipt);
app.post("/pruneStock", pruneStock);
app.post("/pruneConfig", pruneConfig);

app.listen(3000, "0.0.0.0");
