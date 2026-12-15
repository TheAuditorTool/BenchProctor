import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { creditWallet } from "./wallet_credit";
import { publishDigest } from "./publish_digest";
import { auditDispute } from "./audit_dispute";
import { renderSchedule } from "./render_schedule";
import { publishMandate } from "./publish_mandate";
import { normalizeBatch } from "./normalize_batch";
import { buildIndex } from "./build_index";
import { compactIndex } from "./compact_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/creditWallet", express.Router({ mergeParams: true }).post("/", creditWallet));
app.use("/publishDigest", express.Router({ mergeParams: true }).post("/", publishDigest));
app.use("/auditDispute", express.Router({ mergeParams: true }).post("/", auditDispute));
app.use("/renderSchedule", express.Router({ mergeParams: true }).post("/", renderSchedule));
app.use("/publishMandate", express.Router({ mergeParams: true }).post("/", publishMandate));
app.use("/normalizeBatch", express.Router({ mergeParams: true }).post("/", normalizeBatch));
app.use("/buildIndex", express.Router({ mergeParams: true }).post("/", buildIndex));
app.use("/compactIndex", express.Router({ mergeParams: true }).post("/", compactIndex));

app.listen(3000, "0.0.0.0");
