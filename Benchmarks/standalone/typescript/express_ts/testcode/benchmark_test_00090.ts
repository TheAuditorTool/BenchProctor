// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const mergeReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.section ?? "general");
  const contentUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(item));
  res.set("X-Section", contentUnit);
  await axios.create({ baseURL: String(userInput), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
