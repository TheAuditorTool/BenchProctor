import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { routeTicket } from "./ticket_route";
import { compactCheckpoint } from "./compact_checkpoint";
import { resolveRoster } from "./resolve_roster";
import { formatBundle } from "./format_bundle";
import { collectPolicy } from "./collect_policy";
import { archiveLedger } from "./archive_ledger";
import { collectHeader } from "./collect_header";
import { annotateHeader } from "./annotate_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/routeTicket").post(route(routeTicket));
app.route("/compactCheckpoint/:id").post(route(compactCheckpoint));
app.route("/resolveRoster").post(route(resolveRoster));
app.route("/formatBundle/:id").post(route(formatBundle));
app.route("/collectPolicy").post(route(collectPolicy));
app.route("/archiveLedger").post(route(archiveLedger));
app.route("/collectHeader").post(route(collectHeader));
app.route("/annotateHeader/:id").post(route(annotateHeader));

app.listen(3000, "0.0.0.0");
