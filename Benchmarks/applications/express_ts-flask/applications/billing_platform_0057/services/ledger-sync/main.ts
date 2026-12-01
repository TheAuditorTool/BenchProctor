import express, { Request, Response } from "express";
import session from "express-session";

import { postLedgerEntry } from "./ledger_post";
import { exportRecord } from "./export_record";
import { reconcileInvoice } from "./reconcile_invoice";
import { validateProfile } from "./validate_profile";
import { fetchStatement } from "./fetch_statement";
import { pruneDunning } from "./prune_dunning";
import { buildRecord } from "./build_record";
import { loadInvoice } from "./load_invoice";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/postLedgerEntry", postLedgerEntry);
app.post("/exportRecord", exportRecord);
app.post("/reconcileInvoice", reconcileInvoice);
app.post("/validateProfile", validateProfile);
app.post("/fetchStatement", fetchStatement);
app.post("/pruneDunning", pruneDunning);
app.post("/buildRecord", buildRecord);
app.post("/loadInvoice", loadInvoice);

app.listen(3000, "0.0.0.0");
