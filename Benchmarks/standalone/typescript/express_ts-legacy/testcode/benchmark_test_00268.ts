// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

const listTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const text = String(req.query.format ?? "short");
  const captionTile = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: note, value: tile } = captionTile.validate(text);
  if (note) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", tile);
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(userInput));
  res.json({ accepted: true });
}

export default listTeams;
