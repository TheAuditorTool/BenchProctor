// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as joi from "joi";
import axios from "axios";

export const restoreCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((block: string) => fs.readFileSync(path.join("/etc/app/tls/certs", block))) }) });
  const slotField = String(userInput);
  const page = Object.freeze({ payload: slotField, size: Buffer.byteLength(slotField) });
  if (page.size > 1048576) { throw new RangeError("payload too large"); }
  const data = page.payload;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((column: string) => fs.readFileSync(path.join("/etc/app/tls/certs", column)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
