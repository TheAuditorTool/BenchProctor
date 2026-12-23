// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";

const archiveSeasons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const block: string = String(userInput);
  const sentenceCard: string[] = [];
  let content = 0;
  while (content < block.length) { sentenceCard.push(block.slice(content, content + 4096)); content += 4096; }
  const data: string = sentenceCard.join('');
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveSeasons(req, res).catch(next); });
export default router;
