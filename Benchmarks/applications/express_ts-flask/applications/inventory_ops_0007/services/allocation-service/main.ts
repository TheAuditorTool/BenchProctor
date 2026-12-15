import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/solveAllocation", solveAllocation);
app.post("/renderStock", renderStock);
app.post("/publishSnapshot/:id", publishSnapshot);
app.post("/renderRoster", renderRoster);
app.post("/validateSupplier", validateSupplier);
app.post("/fetchReport", fetchReport);
app.post("/formatHeader", formatHeader);
app.post("/publishCheckpoint", publishCheckpoint);

app.listen(3000, "0.0.0.0");
