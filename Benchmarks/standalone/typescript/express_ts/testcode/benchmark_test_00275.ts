// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const pinCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(req.query.layout ?? "index.html");
  const titleCard = "/var/app/data/" + path.basename(heading);
  res.set("X-Layout", fs.existsSync(titleCard) ? "custom" : "standard");
  const notice: string = String(userInput);
  const part: string[] = [];
  let tile = 0;
  while (tile < notice.length) { part.push(notice.slice(tile, tile + 4096)); tile += 4096; }
  const data: string = part.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
