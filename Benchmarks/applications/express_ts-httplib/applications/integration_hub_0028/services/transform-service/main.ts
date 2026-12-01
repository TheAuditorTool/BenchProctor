import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { transformPayload } from "./payload_transform";
import { rotateThreshold } from "./rotate_threshold";
import { rotateRoster } from "./rotate_roster";
import { loadThreshold } from "./load_threshold";
import { renderWindow } from "./render_window";
import { buildPartner } from "./build_partner";
import { validateThreshold } from "./validate_threshold";
import { renderSnapshot } from "./render_snapshot";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/transformPayload", route(transformPayload));
app.post("/rotateThreshold", route(rotateThreshold));
app.post("/rotateRoster", route(rotateRoster));
app.post("/loadThreshold", route(loadThreshold));
app.post("/renderWindow", route(renderWindow));
app.post("/buildPartner", route(buildPartner));
app.post("/validateThreshold", route(validateThreshold));
app.post("/renderSnapshot", route(renderSnapshot));

app.listen(3000, "0.0.0.0");
