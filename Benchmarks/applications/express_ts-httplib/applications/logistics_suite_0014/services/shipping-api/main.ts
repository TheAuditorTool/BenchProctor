import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { quoteShipment } from "./shipment_quote";
import { publishIndex } from "./publish_index";
import { verifyShipment } from "./verify_shipment";
import { verifyHeader } from "./verify_header";
import { summarizeWindow } from "./summarize_window";
import { formatShipment } from "./format_shipment";
import { loadIndex } from "./load_index";
import { exportWindow } from "./export_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/quoteShipment").post(route(quoteShipment));
app.route("/publishIndex").post(route(publishIndex));
app.route("/verifyShipment").post(route(verifyShipment));
app.route("/verifyHeader").post(route(verifyHeader));
app.route("/summarizeWindow").post(route(summarizeWindow));
app.route("/formatShipment").post(route(formatShipment));
app.route("/loadIndex").post(route(loadIndex));
app.route("/exportWindow").post(route(exportWindow));

app.listen(3000, "0.0.0.0");
