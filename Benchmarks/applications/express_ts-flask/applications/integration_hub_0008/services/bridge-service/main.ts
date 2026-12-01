import express, { Request, Response } from "express";
import session from "express-session";

import { bridgeQueue } from "./queue_bridge";
import { validateIndex } from "./validate_index";
import { fetchSummary } from "./fetch_summary";
import { enrichBundle } from "./enrich_bundle";
import { compactManifest } from "./compact_manifest";
import { renderReport } from "./render_report";
import { archiveRoster } from "./archive_roster";
import { loadDigest } from "./load_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/bridgeQueue", bridgeQueue);
app.post("/validateIndex", validateIndex);
app.post("/fetchSummary", fetchSummary);
app.post("/enrichBundle", enrichBundle);
app.post("/compactManifest", compactManifest);
app.post("/renderReport", renderReport);
app.post("/archiveRoster", archiveRoster);
app.post("/loadDigest", loadDigest);

app.listen(3000, "0.0.0.0");
