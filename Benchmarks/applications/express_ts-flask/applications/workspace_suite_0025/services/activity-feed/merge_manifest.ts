// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const summary: string = parts.join(',');
  await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
