// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";

export const suspendItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(userInput)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}
