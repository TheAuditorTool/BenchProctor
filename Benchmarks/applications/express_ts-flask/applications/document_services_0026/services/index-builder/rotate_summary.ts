// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-forwarded-host"] as string) || "";
  const [addendum] = String(preface).split(',');
  const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
