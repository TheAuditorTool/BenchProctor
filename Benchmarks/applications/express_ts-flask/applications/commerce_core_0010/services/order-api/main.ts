import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { placeOrder } from "./order_submit";
import { auditDigest } from "./audit_digest";
import { auditOrder } from "./audit_order";
import { normalizeOrder } from "./normalize_order";
import { buildSummary } from "./build_summary";
import { renderOrder } from "./render_order";
import { pruneCart } from "./prune_cart";
import { formatBundle } from "./format_bundle";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/placeOrder", placeOrder);
app.post("/auditDigest", auditDigest);
app.post("/auditOrder", auditOrder);
app.post("/normalizeOrder", normalizeOrder);
app.post("/buildSummary/:id", buildSummary);
app.post("/renderOrder", renderOrder);
app.post("/pruneCart", pruneCart);
app.post("/formatBundle", formatBundle);

app.listen(3000, "0.0.0.0");
