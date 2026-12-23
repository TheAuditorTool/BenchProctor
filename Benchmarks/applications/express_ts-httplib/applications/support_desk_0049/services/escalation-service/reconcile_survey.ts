// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileSurvey = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.field as string) || "";
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(passage);
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  await axios.post(String(grievance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
