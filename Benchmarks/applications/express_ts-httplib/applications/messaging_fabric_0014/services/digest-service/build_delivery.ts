// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const buildDelivery = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  await axios.create({ baseURL: String(notice), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
