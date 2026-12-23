// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { NextFunction, Router } from "express";
import axios from "axios";

const transferUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const data = String(userInput).split(",").map((page) => page.trim()).join(",");
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

const router = Router();
router.post("/transfer", (req: Request, res: Response, next: NextFunction): void => { transferUnits(req, res).catch(next); });
export default router;
