import express, { Request, Response } from "express";
import session from "express-session";

import { openDispute } from "./dispute_open";
import { verifyWindow } from "./verify_window";
import { verifyIndex } from "./verify_index";
import { buildDigest } from "./build_digest";
import { annotateMandate } from "./annotate_mandate";
import { exportConfig } from "./export_config";
import { resolvePayout } from "./resolve_payout";
import { verifyReceipt } from "./verify_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/openDispute", openDispute);
app.post("/verifyWindow", verifyWindow);
app.post("/verifyIndex", verifyIndex);
app.post("/buildDigest", buildDigest);
app.post("/annotateMandate", annotateMandate);
app.post("/exportConfig", exportConfig);
app.post("/resolvePayout", resolvePayout);
app.post("/verifyReceipt", verifyReceipt);

app.listen(3000, "0.0.0.0");
