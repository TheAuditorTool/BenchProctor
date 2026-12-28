// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.multipart_field as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(passage);
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  http.get(caption);
  res.json({ accepted: true });
}
