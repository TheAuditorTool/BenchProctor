// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await axios.post(String(persona), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
