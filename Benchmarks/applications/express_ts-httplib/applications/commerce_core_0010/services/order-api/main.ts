import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/placeOrder", route(placeOrder));
app.post("/auditDigest", route(auditDigest));
app.post("/auditOrder", route(auditOrder));
app.post("/normalizeOrder", route(normalizeOrder));
app.post("/buildSummary", route(buildSummary));
app.post("/renderOrder", route(renderOrder));
app.post("/pruneCart", route(pruneCart));
app.post("/formatBundle", route(formatBundle));

app.listen(3000, "0.0.0.0");
