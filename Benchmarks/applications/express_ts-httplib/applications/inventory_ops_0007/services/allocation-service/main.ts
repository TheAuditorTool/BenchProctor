import express, { Request, Response } from "express";
import session from "express-session";

import { solveAllocation } from "./allocation_solve";
import { renderStock } from "./render_stock";
import { publishSnapshot } from "./publish_snapshot";
import { renderRoster } from "./render_roster";
import { validateSupplier } from "./validate_supplier";
import { fetchReport } from "./fetch_report";
import { formatHeader } from "./format_header";
import { publishCheckpoint } from "./publish_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/solveAllocation").post(solveAllocation);
app.route("/renderStock").post(renderStock);
app.route("/publishSnapshot").post(publishSnapshot);
app.route("/renderRoster").post(renderRoster);
app.route("/validateSupplier").post(validateSupplier);
app.route("/fetchReport").post(fetchReport);
app.route("/formatHeader").post(formatHeader);
app.route("/publishCheckpoint").post(publishCheckpoint);

app.listen(3000, "0.0.0.0");
