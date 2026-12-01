// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const verifySnapshot = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
