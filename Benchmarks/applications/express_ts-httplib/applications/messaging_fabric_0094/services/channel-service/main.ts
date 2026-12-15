import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { provisionChannel } from "./channel_provision";
import { normalizeSnapshot } from "./normalize_snapshot";
import { compactHeader } from "./compact_header";
import { renderSummary } from "./render_summary";
import { rotateHeader } from "./rotate_header";
import { validateThreshold } from "./validate_threshold";
import { annotateReport } from "./annotate_report";
import { compactReport } from "./compact_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/provisionChannel", express.Router({ mergeParams: true }).post("/", route(provisionChannel)));
app.use("/normalizeSnapshot", express.Router({ mergeParams: true }).post("/", route(normalizeSnapshot)));
app.use("/compactHeader", express.Router({ mergeParams: true }).post("/", route(compactHeader)));
app.use("/renderSummary", express.Router({ mergeParams: true }).post("/", route(renderSummary)));
app.use("/rotateHeader", express.Router({ mergeParams: true }).post("/", route(rotateHeader)));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", route(validateThreshold)));
app.use("/annotateReport", express.Router({ mergeParams: true }).post("/", route(annotateReport)));
app.use("/compactReport", express.Router({ mergeParams: true }).post("/", route(compactReport)));

app.listen(3000, "0.0.0.0");
