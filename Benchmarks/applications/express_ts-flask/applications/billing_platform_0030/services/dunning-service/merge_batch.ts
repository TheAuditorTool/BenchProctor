// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

export const mergeBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(snippet);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const arrears: string = collected.join('');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(arrears));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ accepted: true });
}
