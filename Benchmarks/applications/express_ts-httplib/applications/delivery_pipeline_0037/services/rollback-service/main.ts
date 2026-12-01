import express, { Request, Response } from "express";
import session from "express-session";

import { triggerRollback } from "./rollback_trigger";
import { loadWindow } from "./load_window";
import { publishHeader } from "./publish_header";
import { rotatePolicy } from "./rotate_policy";
import { rotateCanary } from "./rotate_canary";
import { fetchThreshold } from "./fetch_threshold";
import { exportWindow } from "./export_window";
import { mergeLedger } from "./merge_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/triggerRollback", triggerRollback);
app.post("/loadWindow", loadWindow);
app.post("/publishHeader", publishHeader);
app.post("/rotatePolicy", rotatePolicy);
app.post("/rotateCanary", rotateCanary);
app.post("/fetchThreshold", fetchThreshold);
app.post("/exportWindow", exportWindow);
app.post("/mergeLedger", mergeLedger);

app.listen(3000, "0.0.0.0");
