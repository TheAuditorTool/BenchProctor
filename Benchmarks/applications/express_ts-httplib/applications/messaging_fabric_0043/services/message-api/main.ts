import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/publishMessage", publishMessage);
app.post("/verifySnapshot", verifySnapshot);
app.post("/summarizePolicy", summarizePolicy);
app.post("/rotateThreshold/:id", rotateThreshold);
app.post("/publishLedger", publishLedger);
app.post("/summarizeLedger", summarizeLedger);
app.post("/mergeReceipt", mergeReceipt);
app.post("/fetchDelivery", fetchDelivery);

app.listen(3000, "0.0.0.0");
