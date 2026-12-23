// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileReceipt = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.params.id as string) || "";
  const tagline = headline != null ? headline : '';
  await axios.head(String(tagline), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
