import express, { Request, Response } from "express";
import session from "express-session";

import { renderThumbnail } from "./thumbnail_render";
import { compactSnapshot } from "./compact_snapshot";
import { formatRecord } from "./format_record";
import { loadWindow } from "./load_window";
import { reconcileReport } from "./reconcile_report";
import { exportWindow } from "./export_window";
import { publishStream } from "./publish_stream";
import { publishHeader } from "./publish_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/renderThumbnail", renderThumbnail);
app.post("/compactSnapshot", compactSnapshot);
app.post("/formatRecord", formatRecord);
app.post("/loadWindow", loadWindow);
app.post("/reconcileReport", reconcileReport);
app.post("/exportWindow", exportWindow);
app.post("/publishStream", publishStream);
app.post("/publishHeader", publishHeader);

app.listen(3000, "0.0.0.0");
