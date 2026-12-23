// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const priceForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const page: string = String(userInput);
  const extentField: string[] = [];
  let strip = 0;
  while (strip < page.length) { extentField.push(page.slice(strip, strip + 4096)); strip += 4096; }
  const data: string = extentField.join('');
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}
