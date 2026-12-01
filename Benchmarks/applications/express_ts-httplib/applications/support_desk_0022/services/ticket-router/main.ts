import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { routeTicket } from "./ticket_route";
import { summarizeSchedule } from "./summarize_schedule";
import { compactBundle } from "./compact_bundle";
import { resolveSchedule } from "./resolve_schedule";
import { buildMacro } from "./build_macro";
import { verifyPolicy } from "./verify_policy";
import { resolveTicket } from "./resolve_ticket";
import { buildRoster } from "./build_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeTicket", routeTicket);
app.post("/summarizeSchedule", summarizeSchedule);
app.post("/compactBundle", compactBundle);
app.post("/resolveSchedule", resolveSchedule);
app.post("/buildMacro", buildMacro);
app.post("/verifyPolicy", verifyPolicy);
app.post("/resolveTicket", resolveTicket);
app.post("/buildRoster", buildRoster);

app.listen(3000, "0.0.0.0");
