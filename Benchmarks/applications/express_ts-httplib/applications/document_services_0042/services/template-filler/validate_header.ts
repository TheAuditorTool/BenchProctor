// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { createClient } from "redis";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  const addendum = String(subtitle).replace(/\u0000/g, "");
  await db.query("SELECT * FROM users WHERE id = $1", [addendum]);
  res.json({ accepted: true });
}
