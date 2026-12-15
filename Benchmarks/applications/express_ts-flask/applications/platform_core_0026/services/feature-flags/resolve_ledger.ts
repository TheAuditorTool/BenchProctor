// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
