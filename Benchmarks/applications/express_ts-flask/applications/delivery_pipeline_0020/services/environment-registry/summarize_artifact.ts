// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

export const summarizeArtifact = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const summary = (await _cache.get("user_data")) || "";
  const notice = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", summary);
  nodeSerialize.unserialize(notice);
  res.json({ accepted: true });
}
