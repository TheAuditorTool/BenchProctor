// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import Ajv from "ajv";
import axios from "axios";

export const reserveVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const detail = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(detail);
  const userInput = detail.value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = `${userInput}`;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
