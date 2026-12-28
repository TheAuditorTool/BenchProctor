// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const mergeSession = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const persona = new TextDecoder("utf-8").decode(Buffer.from(subtitle, "utf-8"));
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const footnote = destinations.get(String(persona));
  if (footnote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(footnote), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
