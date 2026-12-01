// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import axios from "axios";

export const collectReceipt = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body as string) || "";
  const montage = nodeUtil.format("%s", quotation);
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
