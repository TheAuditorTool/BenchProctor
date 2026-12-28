// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const arrears = String(memo).replace(/\u0000/g, "");
  await axios.head(String(arrears), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
