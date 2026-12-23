// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.field as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(blurb);
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
