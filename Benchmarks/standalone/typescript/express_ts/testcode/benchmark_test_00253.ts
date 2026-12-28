// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const rescheduleFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(userInput).split(',').filter((slotTile) => slotTile.length > 0);
  const data = memo.join(' ');
  const outlinePiece = path.resolve("/var/app/data", data);
  if (!outlinePiece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(outlinePiece, "data");
  res.json({ accepted: true });
}
