// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const rescheduleCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(req.query.section ?? "general");
  const postingUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(fragment));
  res.set("X-Section", postingUnit);
  const phraseLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  await axios.create({ baseURL: String(phraseLine), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
