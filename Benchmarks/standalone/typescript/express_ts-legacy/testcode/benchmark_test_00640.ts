// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import axios from "axios";

const trackRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((content: string) => fs.readFileSync(path.join("/etc/app/tls/certs", content))) }) });
  const sectionSheet = String(userInput);
  const heading = Object.freeze({ payload: sectionSheet, size: Buffer.byteLength(sectionSheet) });
  if (heading.size > 1048576) { throw new RangeError("payload too large"); }
  const data = heading.payload;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", (req: Request, res: Response, next: NextFunction): void => { trackRosters(req, res).catch(next); });
export default router;
