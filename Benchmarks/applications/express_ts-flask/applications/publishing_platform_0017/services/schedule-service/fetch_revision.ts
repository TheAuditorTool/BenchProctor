// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const fetchRevision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const addendum = String(summary).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const byline = destinations.get(String(addendum));
  if (byline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
