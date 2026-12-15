// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as zod from "zod";

export const mergeMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = String(tagline).replace(/\u0000/g, "");
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  http.get(grievance);
  res.json({ accepted: true });
}
