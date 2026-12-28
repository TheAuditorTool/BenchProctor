// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import axios from "axios";

export const estimateWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const block = new Map([["value", String(userInput)]]);
  const data = block.get("value") ?? "";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((chunkStrip: string) => fs.readFileSync(path.join("/etc/app/tls/certs", chunkStrip)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}
