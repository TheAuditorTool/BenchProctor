// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const compactTenant = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = await Promise.all(String(subtitle).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
