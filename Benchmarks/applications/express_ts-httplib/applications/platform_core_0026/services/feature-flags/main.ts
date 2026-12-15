import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { evaluateFlag } from "./flag_evaluate";
import { buildSnapshot } from "./build_snapshot";
import { validateSecret } from "./validate_secret";
import { verifyFlag } from "./verify_flag";
import { resolveLedger } from "./resolve_ledger";
import { annotateReport } from "./annotate_report";
import { summarizeTenant } from "./summarize_tenant";
import { rotateSummary } from "./rotate_summary";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/evaluateFlag", route(evaluateFlag));
app.post("/buildSnapshot", route(buildSnapshot));
app.post("/validateSecret", route(validateSecret));
app.post("/verifyFlag", route(verifyFlag));
app.post("/resolveLedger", route(resolveLedger));
app.post("/annotateReport", route(annotateReport));
app.post("/summarizeTenant", route(summarizeTenant));
app.post("/rotateSummary", route(rotateSummary));

app.listen(3000, "0.0.0.0");
