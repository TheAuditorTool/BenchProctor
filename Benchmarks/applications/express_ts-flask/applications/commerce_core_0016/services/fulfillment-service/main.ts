import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { queueFulfillment } from "./fulfillment_queue";
import { normalizeRecord } from "./normalize_record";
import { collectCart } from "./collect_cart";
import { resolveSnapshot } from "./resolve_snapshot";
import { reconcileReceipt } from "./reconcile_receipt";
import { archiveRecord } from "./archive_record";
import { fetchBundle } from "./fetch_bundle";
import { verifyIndex } from "./verify_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/queueFulfillment", queueFulfillment);
app.post("/normalizeRecord", normalizeRecord);
app.post("/collectCart", collectCart);
app.post("/resolveSnapshot", resolveSnapshot);
app.post("/reconcileReceipt", reconcileReceipt);
app.post("/archiveRecord", archiveRecord);
app.post("/fetchBundle", fetchBundle);
app.post("/verifyIndex", verifyIndex);

app.listen(3000, "0.0.0.0");
