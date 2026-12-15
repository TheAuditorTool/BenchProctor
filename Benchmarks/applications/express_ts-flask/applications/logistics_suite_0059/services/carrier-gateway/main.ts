import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { dispatchCarrier } from "./carrier_dispatch";
import { resolveRecord } from "./resolve_record";
import { renderIndex } from "./render_index";
import { rotateSchedule } from "./rotate_schedule";
import { reconcileBundle } from "./reconcile_bundle";
import { formatDigest } from "./format_digest";
import { collectHeader } from "./collect_header";
import { summarizeBundle } from "./summarize_bundle";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/dispatchCarrier", express.Router({ mergeParams: true }).post("/", route(dispatchCarrier)));
app.use("/resolveRecord", express.Router({ mergeParams: true }).post("/", route(resolveRecord)));
app.use("/renderIndex", express.Router({ mergeParams: true }).post("/", route(renderIndex)));
app.use("/rotateSchedule", express.Router({ mergeParams: true }).post("/", route(rotateSchedule)));
app.use("/reconcileBundle", express.Router({ mergeParams: true }).post("/", route(reconcileBundle)));
app.use("/formatDigest", express.Router({ mergeParams: true }).post("/", route(formatDigest)));
app.use("/collectHeader", express.Router({ mergeParams: true }).post("/", route(collectHeader)));
app.use("/summarizeBundle", express.Router({ mergeParams: true }).post("/", route(summarizeBundle)));

app.listen(3000, "0.0.0.0");
