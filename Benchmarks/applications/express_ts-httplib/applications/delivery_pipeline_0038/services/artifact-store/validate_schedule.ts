// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateSchedule = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-forwarded-host"] as string) || "";
  const text: string = String(heading);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const transcript: string = collected.join('');
  const headline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(transcript));
  await axios.create({ baseURL: String(headline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
