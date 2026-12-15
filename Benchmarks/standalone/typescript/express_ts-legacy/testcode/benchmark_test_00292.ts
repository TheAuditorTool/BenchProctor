// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const cancelPurchases = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

export default cancelPurchases;
