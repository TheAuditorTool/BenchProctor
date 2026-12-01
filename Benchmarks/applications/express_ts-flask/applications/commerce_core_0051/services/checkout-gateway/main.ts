import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { startCheckout } from "./checkout_session";
import { collectProfile } from "./collect_profile";
import { summarizeFulfillment } from "./summarize_fulfillment";
import { verifySchedule } from "./verify_schedule";
import { verifyOrder } from "./verify_order";
import { annotateSchedule } from "./annotate_schedule";
import { validateIndex } from "./validate_index";
import { normalizeBatch } from "./normalize_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/startCheckout", startCheckout);
app.post("/collectProfile", collectProfile);
app.post("/summarizeFulfillment", summarizeFulfillment);
app.post("/verifySchedule", verifySchedule);
app.post("/verifyOrder", verifyOrder);
app.post("/annotateSchedule", annotateSchedule);
app.post("/validateIndex", validateIndex);
app.post("/normalizeBatch/:id", normalizeBatch);

app.listen(3000, "0.0.0.0");
