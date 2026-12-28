// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const verifyEscalation = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = decodeURIComponent(note);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const inquiry = destinations.get(String(grievance));
  if (inquiry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(inquiry), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
