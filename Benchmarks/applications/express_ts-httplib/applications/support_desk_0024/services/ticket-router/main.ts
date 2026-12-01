import express, { Request, Response } from "express";
import session from "express-session";

import { routeTicket } from "./ticket_route";
import { rotateTicket } from "./rotate_ticket";
import { publishDigest } from "./publish_digest";
import { normalizeEscalation } from "./normalize_escalation";
import { archiveEscalation } from "./archive_escalation";
import { renderEscalation } from "./render_escalation";
import { loadWindow } from "./load_window";
import { buildWindow } from "./build_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/routeTicket", routeTicket);
app.post("/rotateTicket", rotateTicket);
app.post("/publishDigest", publishDigest);
app.post("/normalizeEscalation", normalizeEscalation);
app.post("/archiveEscalation", archiveEscalation);
app.post("/renderEscalation/:id", renderEscalation);
app.post("/loadWindow", loadWindow);
app.post("/buildWindow", buildWindow);

app.listen(3000, "0.0.0.0");
