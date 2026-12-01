// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const compactBundle = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.multipart_field as string) || "";
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
