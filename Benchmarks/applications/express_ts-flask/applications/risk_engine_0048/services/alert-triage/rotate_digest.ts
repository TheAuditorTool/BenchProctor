// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const rotateDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = Buffer.from(memo, "base64").toString();
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
