// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const compactSession = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const persona: string = await new Promise<string>((resolve) => setImmediate(resolve, String(subtitle)));
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await axios.create({ baseURL: String(excerpt), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
