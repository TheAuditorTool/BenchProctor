import express, { Request, Response } from "express";
import session from "express-session";

import { renderPreview } from "./preview_render";
import { formatPolicy } from "./format_policy";
import { fetchRecord } from "./fetch_record";
import { buildSnapshot } from "./build_snapshot";
import { enrichProfile } from "./enrich_profile";
import { collectTaxonomy } from "./collect_taxonomy";
import { archiveHeader } from "./archive_header";
import { resolveLedger } from "./resolve_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/renderPreview", renderPreview);
app.post("/formatPolicy", formatPolicy);
app.post("/fetchRecord", fetchRecord);
app.post("/buildSnapshot", buildSnapshot);
app.post("/enrichProfile", enrichProfile);
app.post("/collectTaxonomy", collectTaxonomy);
app.post("/archiveHeader", archiveHeader);
app.post("/resolveLedger", resolveLedger);

app.listen(3000, "0.0.0.0");
