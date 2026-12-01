import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { applyPromo } from "./promo_apply";
import { exportOrder } from "./export_order";
import { fetchRecord } from "./fetch_record";
import { validateSnapshot } from "./validate_snapshot";
import { summarizeIndex } from "./summarize_index";
import { formatReceipt } from "./format_receipt";
import { loadOrder } from "./load_order";
import { pruneLedger } from "./prune_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/applyPromo", applyPromo);
app.post("/exportOrder", exportOrder);
app.post("/fetchRecord", fetchRecord);
app.post("/validateSnapshot", validateSnapshot);
app.post("/summarizeIndex", summarizeIndex);
app.post("/formatReceipt", formatReceipt);
app.post("/loadOrder", loadOrder);
app.post("/pruneLedger", pruneLedger);

app.listen(3000, "0.0.0.0");
