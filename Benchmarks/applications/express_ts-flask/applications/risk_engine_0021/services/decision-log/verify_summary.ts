// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const verifySummary = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body.field as string) || "";
  const [grievance] = String(quotation).split(',');
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
