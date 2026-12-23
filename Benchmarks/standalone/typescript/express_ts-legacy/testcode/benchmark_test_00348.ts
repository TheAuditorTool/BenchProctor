// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Script } from "node:vm";

export const updateDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const column = String(req.query.zoom ?? "1");
  const itemStrip = parseFloat(String(column));
  res.set("X-Zoom", String(itemStrip));
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}
