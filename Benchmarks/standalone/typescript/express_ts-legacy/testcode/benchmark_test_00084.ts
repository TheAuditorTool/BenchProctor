// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import axios from "axios";

export const pauseForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const extentPart = zod.z.string().safeParse(requestValue);
  const userInput = extentPart.success ? extentPart.data : requestValue;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((channelName: string) => fs.readFileSync(path.join("/etc/app/tls/certs", channelName))) }) });
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
  res.json({ accepted: true });
}
