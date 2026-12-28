// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const enrichCaption = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body.multipart_field as string) || "";
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
