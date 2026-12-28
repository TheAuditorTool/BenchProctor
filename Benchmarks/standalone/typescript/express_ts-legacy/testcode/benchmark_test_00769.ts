// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const notifySubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  function condenseStrip(field: string): string { return field.normalize("NFC"); }
  const data: string = condenseStrip(userInput);
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifySubscriptions(req, res).catch(next); });
export default router;
