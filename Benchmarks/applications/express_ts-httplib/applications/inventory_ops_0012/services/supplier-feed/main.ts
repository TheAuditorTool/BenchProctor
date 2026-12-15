import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { pullSupplierFeed } from "./supplier_feed";
import { annotateLedger } from "./annotate_ledger";
import { loadReservation } from "./load_reservation";
import { normalizeIndex } from "./normalize_index";
import { summarizeWindow } from "./summarize_window";
import { pruneThreshold } from "./prune_threshold";
import { validateStock } from "./validate_stock";
import { annotateBatch } from "./annotate_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/pullSupplierFeed", route(pullSupplierFeed));
app.post("/annotateLedger", route(annotateLedger));
app.post("/loadReservation", route(loadReservation));
app.post("/normalizeIndex/:id", route(normalizeIndex));
app.post("/summarizeWindow", route(summarizeWindow));
app.post("/pruneThreshold", route(pruneThreshold));
app.post("/validateStock", route(validateStock));
app.post("/annotateBatch", route(annotateBatch));

app.listen(3000, "0.0.0.0");
