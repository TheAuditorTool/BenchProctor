// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Script } from "node:vm";

export const extendRefunds = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const memo = String(req.query.zoom ?? "1");
  const blockTile = parseFloat(String(memo));
  res.set("X-Zoom", String(blockTile));
  const data = nodeUtil.format("%s", userInput);
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}
