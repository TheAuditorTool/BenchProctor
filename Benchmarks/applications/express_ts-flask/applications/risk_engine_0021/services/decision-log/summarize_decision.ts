// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const summarizeDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const quotation = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = Buffer.from(quotation, "base64").toString();
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  http.get(verdict);
  res.json({ accepted: true });
}
