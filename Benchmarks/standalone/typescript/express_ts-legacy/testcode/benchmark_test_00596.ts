// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";

export const rankInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const block = userInput;
  const data = (block && block.length > 0) ? block : 'default';
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}
