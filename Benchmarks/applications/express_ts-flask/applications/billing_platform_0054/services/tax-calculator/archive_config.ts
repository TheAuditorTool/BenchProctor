// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const archiveConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const dunning = tokens.join(' ');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(dunning));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(remittance);
  res.json({ accepted: true });
}
