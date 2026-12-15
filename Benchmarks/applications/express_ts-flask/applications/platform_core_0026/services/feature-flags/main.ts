import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/evaluateFlag", evaluateFlag);
app.post("/buildSnapshot", buildSnapshot);
app.post("/validateSecret", validateSecret);
app.post("/verifyFlag", verifyFlag);
app.post("/resolveLedger", resolveLedger);
app.post("/annotateReport", annotateReport);
app.post("/summarizeTenant", summarizeTenant);
app.post("/rotateSummary", rotateSummary);

app.listen(3000, "0.0.0.0");
