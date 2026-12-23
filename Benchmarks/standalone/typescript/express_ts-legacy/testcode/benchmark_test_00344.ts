// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const activateMenus = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const subject = String(req.query.format ?? "short");
  const contentRow = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: note, value: tile } = contentRow.validate(subject);
  if (note) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", tile);
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(userInput));
  res.json({ accepted: true });
}
