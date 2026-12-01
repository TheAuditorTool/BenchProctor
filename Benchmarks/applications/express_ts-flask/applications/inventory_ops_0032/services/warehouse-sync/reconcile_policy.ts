// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcilePolicy = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const backorder = String(preface).replace(/\u0000/g, "");
  const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
