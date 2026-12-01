import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { provisionChannel } from "./channel_provision";
import { compactReceipt } from "./compact_receipt";
import { fetchCheckpoint } from "./fetch_checkpoint";
import { validateReceipt } from "./validate_receipt";
import { exportThreshold } from "./export_threshold";
import { verifySubscription } from "./verify_subscription";
import { pruneLedger } from "./prune_ledger";
import { rotateLedger } from "./rotate_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/provisionChannel", route(provisionChannel));
app.post("/compactReceipt", route(compactReceipt));
app.post("/fetchCheckpoint", route(fetchCheckpoint));
app.post("/validateReceipt", route(validateReceipt));
app.post("/exportThreshold", route(exportThreshold));
app.post("/verifySubscription", route(verifySubscription));
app.post("/pruneLedger", route(pruneLedger));
app.post("/rotateLedger", route(rotateLedger));

app.listen(3000, "0.0.0.0");
