// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const auditDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const text: string = String(summary);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const restock: string = collected.join('');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const backorder = destinations.get(String(restock));
  if (backorder === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
