import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { publishMessage } from "./message_publish";
import { verifySnapshot } from "./verify_snapshot";
import { summarizePolicy } from "./summarize_policy";
import { rotateThreshold } from "./rotate_threshold";
import { publishLedger } from "./publish_ledger";
import { summarizeLedger } from "./summarize_ledger";
import { mergeReceipt } from "./merge_receipt";
import { fetchDelivery } from "./fetch_delivery";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/publishMessage", route(publishMessage));
app.post("/verifySnapshot", route(verifySnapshot));
app.post("/summarizePolicy", route(summarizePolicy));
app.post("/rotateThreshold/:id", route(rotateThreshold));
app.post("/publishLedger", route(publishLedger));
app.post("/summarizeLedger", route(summarizeLedger));
app.post("/mergeReceipt", route(mergeReceipt));
app.post("/fetchDelivery", route(fetchDelivery));

app.listen(3000, "0.0.0.0");
