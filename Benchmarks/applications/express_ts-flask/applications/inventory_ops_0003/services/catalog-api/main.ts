import express, { Request, Response } from "express";
import session from "express-session";

import { lookupSku } from "./sku_lookup";
import { rotateWindow } from "./rotate_window";
import { auditHeader } from "./audit_header";
import { buildBatch } from "./build_batch";
import { loadIndex } from "./load_index";
import { publishReservation } from "./publish_reservation";
import { auditPolicy } from "./audit_policy";
import { fetchCheckpoint } from "./fetch_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/lookupSku", express.Router({ mergeParams: true }).post("/", lookupSku));
app.use("/rotateWindow/:id", express.Router({ mergeParams: true }).post("/", rotateWindow));
app.use("/auditHeader", express.Router({ mergeParams: true }).post("/", auditHeader));
app.use("/buildBatch", express.Router({ mergeParams: true }).post("/", buildBatch));
app.use("/loadIndex", express.Router({ mergeParams: true }).post("/", loadIndex));
app.use("/publishReservation", express.Router({ mergeParams: true }).post("/", publishReservation));
app.use("/auditPolicy/:id", express.Router({ mergeParams: true }).post("/", auditPolicy));
app.use("/fetchCheckpoint", express.Router({ mergeParams: true }).post("/", fetchCheckpoint));

app.listen(3000, "0.0.0.0");
