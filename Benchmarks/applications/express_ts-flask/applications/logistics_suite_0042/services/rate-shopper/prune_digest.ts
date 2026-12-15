// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const pruneDigest = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-custom-header"] as string) || "";
  const consignment = blurb != null ? blurb : '';
  await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
