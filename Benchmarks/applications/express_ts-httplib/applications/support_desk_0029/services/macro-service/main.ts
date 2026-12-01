import express, { Request, Response } from "express";
import session from "express-session";

import { applyMacro } from "./macro_apply";
import { renderThreshold } from "./render_threshold";
import { summarizeRoster } from "./summarize_roster";
import { summarizeHeader } from "./summarize_header";
import { buildWindow } from "./build_window";
import { verifyConfig } from "./verify_config";
import { resolveSnapshot } from "./resolve_snapshot";
import { summarizeSnapshot } from "./summarize_snapshot";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/applyMacro", applyMacro);
app.post("/renderThreshold", renderThreshold);
app.post("/summarizeRoster/:id", summarizeRoster);
app.post("/summarizeHeader/:id", summarizeHeader);
app.post("/buildWindow", buildWindow);
app.post("/verifyConfig", verifyConfig);
app.post("/resolveSnapshot", resolveSnapshot);
app.post("/summarizeSnapshot", summarizeSnapshot);

app.listen(3000, "0.0.0.0");
