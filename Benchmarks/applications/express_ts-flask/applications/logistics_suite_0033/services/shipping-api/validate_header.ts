// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.cookies?.session_token as string) || "";
  const text: string = String(excerpt);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const consignment: string = collected.join('');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(parcel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
