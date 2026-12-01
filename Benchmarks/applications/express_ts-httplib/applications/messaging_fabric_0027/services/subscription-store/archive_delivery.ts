// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const archiveDelivery = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.query.id as string) || "";
  const bulletin = memo != null ? memo : '';
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
