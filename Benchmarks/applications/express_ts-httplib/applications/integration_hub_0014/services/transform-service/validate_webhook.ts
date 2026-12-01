// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import axios from "axios";

export const validateWebhook = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  const handshake = nodeUtil.format("%s", excerpt);
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
