import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { lookupOrder } from "./order_lookup";
import { loadReceipt } from "./load_receipt";
import { verifyBundle } from "./verify_bundle";
import { formatFulfillment } from "./format_fulfillment";
import { mergeCart } from "./merge_cart";
import { validateManifest } from "./validate_manifest";
import { buildManifest } from "./build_manifest";
import { collectConfig } from "./collect_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/lookupOrder", route(lookupOrder));
app.post("/loadReceipt", route(loadReceipt));
app.post("/verifyBundle", route(verifyBundle));
app.post("/formatFulfillment", route(formatFulfillment));
app.post("/mergeCart", route(mergeCart));
app.post("/validateManifest", route(validateManifest));
app.post("/buildManifest", route(buildManifest));
app.post("/collectConfig/:id", route(collectConfig));

app.listen(3000, "0.0.0.0");
