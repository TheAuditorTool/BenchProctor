// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const payload = { raw: memo, get value() { return String(this.raw).normalize("NFC"); } };
  const verdict = payload.value;
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
