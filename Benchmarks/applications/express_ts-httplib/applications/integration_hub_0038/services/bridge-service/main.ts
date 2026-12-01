import express, { Request, Response } from "express";
import session from "express-session";

import { bridgeQueue } from "./queue_bridge";
import { fetchDigest } from "./fetch_digest";
import { compactReport } from "./compact_report";
import { auditHeader } from "./audit_header";
import { fetchReport } from "./fetch_report";
import { annotateBundle } from "./annotate_bundle";
import { archivePartner } from "./archive_partner";
import { formatRoster } from "./format_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/bridgeQueue", bridgeQueue);
app.post("/fetchDigest", fetchDigest);
app.post("/compactReport", compactReport);
app.post("/auditHeader", auditHeader);
app.post("/fetchReport", fetchReport);
app.post("/annotateBundle", annotateBundle);
app.post("/archivePartner", archivePartner);
app.post("/formatRoster", formatRoster);

app.listen(3000, "0.0.0.0");
