// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const renderProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(headline), receivedAt: Date.now() };
  const { value: bulletin } = received;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(bulletin));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
