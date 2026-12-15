// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const suspendEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ accepted: true });
}

export default suspendEstimates;
