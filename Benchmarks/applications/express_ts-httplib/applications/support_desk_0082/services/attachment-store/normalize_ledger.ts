// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = String(summary).replace(/\u0000/g, "");
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
