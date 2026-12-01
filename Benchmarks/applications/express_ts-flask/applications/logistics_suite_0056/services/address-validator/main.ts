import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { validateAddress } from "./address_validate";
import { loadLedger } from "./load_ledger";
import { fetchShipment } from "./fetch_shipment";
import { rotateProfile } from "./rotate_profile";
import { verifyCarrier } from "./verify_carrier";
import { pruneConfig } from "./prune_config";
import { mergeWindow } from "./merge_window";
import { normalizeWindow } from "./normalize_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/validateAddress", route(validateAddress));
app.post("/loadLedger", route(loadLedger));
app.post("/fetchShipment", route(fetchShipment));
app.post("/rotateProfile", route(rotateProfile));
app.post("/verifyCarrier", route(verifyCarrier));
app.post("/pruneConfig", route(pruneConfig));
app.post("/mergeWindow", route(mergeWindow));
app.post("/normalizeWindow", route(normalizeWindow));

app.listen(3000, "0.0.0.0");
