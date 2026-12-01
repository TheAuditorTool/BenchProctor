// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { createClient } from "redis";

export const auditSummary = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const remark = (await _cache.get("user_data")) || "";
  const payload = { get value() { return remark; } };
  const remittance = payload.value;
  http.get(remittance);
  res.json({ accepted: true });
}
