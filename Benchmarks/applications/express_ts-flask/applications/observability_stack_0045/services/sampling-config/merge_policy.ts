// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const mergePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(heading)]]);
  const cohort = fields.get("value") ?? "";
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  await axios.create({ baseURL: String(gauge), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
