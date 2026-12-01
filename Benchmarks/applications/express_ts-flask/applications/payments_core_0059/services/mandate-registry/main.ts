import express, { Request, Response } from "express";
import session from "express-session";

import { registerMandate } from "./mandate_register";
import { summarizeReport } from "./summarize_report";
import { buildProfile } from "./build_profile";
import { mergeDispute } from "./merge_dispute";
import { rotatePayout } from "./rotate_payout";
import { collectHeader } from "./collect_header";
import { renderBundle } from "./render_bundle";
import { formatPayout } from "./format_payout";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/registerMandate", registerMandate);
app.post("/summarizeReport/:id", summarizeReport);
app.post("/buildProfile", buildProfile);
app.post("/mergeDispute", mergeDispute);
app.post("/rotatePayout", rotatePayout);
app.post("/collectHeader", collectHeader);
app.post("/renderBundle", renderBundle);
app.post("/formatPayout", formatPayout);

app.listen(3000, "0.0.0.0");
