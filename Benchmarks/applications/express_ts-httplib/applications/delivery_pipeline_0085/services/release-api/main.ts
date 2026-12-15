import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { cutRelease } from "./release_cut";
import { pruneReport } from "./prune_report";
import { loadRelease } from "./load_release";
import { exportSnapshot } from "./export_snapshot";
import { renderRecord } from "./render_record";
import { validateApproval } from "./validate_approval";
import { rotateReceipt } from "./rotate_receipt";
import { mergePolicy } from "./merge_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/cutRelease", express.Router({ mergeParams: true }).post("/", cutRelease));
app.use("/pruneReport", express.Router({ mergeParams: true }).post("/", pruneReport));
app.use("/loadRelease", express.Router({ mergeParams: true }).post("/", loadRelease));
app.use("/exportSnapshot", express.Router({ mergeParams: true }).post("/", exportSnapshot));
app.use("/renderRecord", express.Router({ mergeParams: true }).post("/", renderRecord));
app.use("/validateApproval", express.Router({ mergeParams: true }).post("/", validateApproval));
app.use("/rotateReceipt/:id", express.Router({ mergeParams: true }).post("/", rotateReceipt));
app.use("/mergePolicy", express.Router({ mergeParams: true }).post("/", mergePolicy));

app.listen(3000, "0.0.0.0");
