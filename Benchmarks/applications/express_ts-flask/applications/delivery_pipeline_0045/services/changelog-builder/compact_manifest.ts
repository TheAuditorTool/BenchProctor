// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const tagline = String(paragraph).replace(/\u0000/g, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(tagline));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(wording), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
