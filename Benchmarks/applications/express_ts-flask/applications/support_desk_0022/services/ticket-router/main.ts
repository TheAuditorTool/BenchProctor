import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeTicket/:id", route(routeTicket));
app.post("/summarizeSchedule", route(summarizeSchedule));
app.post("/compactBundle", route(compactBundle));
app.post("/resolveSchedule", route(resolveSchedule));
app.post("/buildMacro", route(buildMacro));
app.post("/verifyPolicy", route(verifyPolicy));
app.post("/resolveTicket", route(resolveTicket));
app.post("/buildRoster", route(buildRoster));

app.listen(3000, "0.0.0.0");
