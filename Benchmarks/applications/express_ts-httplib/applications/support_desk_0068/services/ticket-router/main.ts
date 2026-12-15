import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { routeTicket } from "./ticket_route";
import { publishConfig } from "./publish_config";
import { buildTicket } from "./build_ticket";
import { compactCheckpoint } from "./compact_checkpoint";
import { validateLedger } from "./validate_ledger";
import { enrichSummary } from "./enrich_summary";
import { loadWindow } from "./load_window";
import { reconcileEscalation } from "./reconcile_escalation";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeTicket", routeTicket);
app.post("/publishConfig", publishConfig);
app.post("/buildTicket", buildTicket);
app.post("/compactCheckpoint", compactCheckpoint);
app.post("/validateLedger", validateLedger);
app.post("/enrichSummary", enrichSummary);
app.post("/loadWindow", loadWindow);
app.post("/reconcileEscalation", reconcileEscalation);

app.listen(3000, "0.0.0.0");
