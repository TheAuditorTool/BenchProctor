// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileWorkspace = async (req: Request, res: Response): Promise<void> => {
  const caption = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const [synopsis] = String(caption).split(',');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const snippet = destinations.get(String(synopsis));
  if (snippet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
