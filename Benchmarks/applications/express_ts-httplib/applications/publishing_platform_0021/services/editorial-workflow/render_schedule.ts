// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.field as string) || "";
  const byline = decodeURIComponent(preface);
  await axios.create({ baseURL: String(byline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
