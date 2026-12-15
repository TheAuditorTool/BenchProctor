// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const verifyMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = tagline;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  http.get(grievance);
  res.json({ accepted: true });
}
