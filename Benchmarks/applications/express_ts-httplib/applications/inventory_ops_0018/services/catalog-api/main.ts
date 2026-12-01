import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupSku", route(lookupSku));
app.post("/publishRecord", route(publishRecord));
app.post("/loadProfile", route(loadProfile));
app.post("/validateReceipt/:id", route(validateReceipt));
app.post("/publishManifest", route(publishManifest));
app.post("/enrichReceipt", route(enrichReceipt));
app.post("/pruneStock/:id", route(pruneStock));
app.post("/pruneConfig", route(pruneConfig));

app.listen(3000, "0.0.0.0");
