import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { tagTaxonomy } from "./taxonomy_tag";
import { publishConfig } from "./publish_config";
import { loadRecord } from "./load_record";
import { fetchConfig } from "./fetch_config";
import { normalizeSummary } from "./normalize_summary";
import { summarizeReceipt } from "./summarize_receipt";
import { collectHeader } from "./collect_header";
import { formatReceipt } from "./format_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/tagTaxonomy", handler: tagTaxonomy },
  { path: "/publishConfig", handler: publishConfig },
  { path: "/loadRecord", handler: loadRecord },
  { path: "/fetchConfig", handler: fetchConfig },
  { path: "/normalizeSummary", handler: normalizeSummary },
  { path: "/summarizeReceipt", handler: summarizeReceipt },
  { path: "/collectHeader", handler: collectHeader },
  { path: "/formatReceipt", handler: formatReceipt },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
