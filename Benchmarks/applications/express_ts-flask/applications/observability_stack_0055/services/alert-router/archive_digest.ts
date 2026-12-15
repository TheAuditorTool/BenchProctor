// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const archiveDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = notice;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
  const outbound = { method: "get", url: String(cohort), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
