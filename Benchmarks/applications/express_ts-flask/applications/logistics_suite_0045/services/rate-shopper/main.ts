import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { shopRate } from "./rate_shop";
import { publishSummary } from "./publish_summary";
import { rotateBundle } from "./rotate_bundle";
import { loadShipment } from "./load_shipment";
import { collectDigest } from "./collect_digest";
import { loadManifest } from "./load_manifest";
import { publishShipment } from "./publish_shipment";
import { validateBundle } from "./validate_bundle";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shopRate", shopRate);
app.post("/publishSummary", publishSummary);
app.post("/rotateBundle/:id", rotateBundle);
app.post("/loadShipment", loadShipment);
app.post("/collectDigest", collectDigest);
app.post("/loadManifest", loadManifest);
app.post("/publishShipment", publishShipment);
app.post("/validateBundle", validateBundle);

app.listen(3000, "0.0.0.0");
