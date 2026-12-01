// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const resolveReceipt = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const citation = (await _cache.get("user_data")) || "";
  const formData = Object.freeze({ payload: citation });
  const remittance = formData.payload;
  JSON.parse(remittance);
  res.json({ accepted: true });
}
