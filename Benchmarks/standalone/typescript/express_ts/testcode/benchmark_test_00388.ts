// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const activateLessons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const strip = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", strip);
  const memoStrip: string = String(userInput);
  const tile: string[] = [];
  let chunk = 0;
  while (chunk < memoStrip.length) { tile.push(memoStrip.slice(chunk, chunk + 4096)); chunk += 4096; }
  const data: string = tile.join('');
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}
