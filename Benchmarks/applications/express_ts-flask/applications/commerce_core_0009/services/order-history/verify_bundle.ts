// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const verifyBundle = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body as string) || "";
  const backorder = String(paragraph).slice(0, 200);
  const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
