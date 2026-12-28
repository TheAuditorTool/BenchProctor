// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(heading);
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  await axios.post(String(inquiry), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
