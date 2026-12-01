import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { routeAlert } from "./alert_route";
import { renderAlert } from "./render_alert";
import { collectThreshold } from "./collect_threshold";
import { auditIndex } from "./audit_index";
import { validateHeader } from "./validate_header";
import { loadProfile } from "./load_profile";
import { resolveTrace } from "./resolve_trace";
import { buildCheckpoint } from "./build_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeAlert", routeAlert);
app.post("/renderAlert", renderAlert);
app.post("/collectThreshold", collectThreshold);
app.post("/auditIndex", auditIndex);
app.post("/validateHeader", validateHeader);
app.post("/loadProfile", loadProfile);
app.post("/resolveTrace", resolveTrace);
app.post("/buildCheckpoint", buildCheckpoint);

app.listen(3000, "0.0.0.0");
