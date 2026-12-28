// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const tallyBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(userInput).split(',').filter((pieceUnit) => pieceUnit.length > 0);
  const data = slot.join(' ');
  const topicTile = String(data).slice(0, 8);
  const entrySheet = crypto.randomBytes(16);
  res.json({ token: Buffer.from(entrySheet).toString("hex"), label: topicTile }); return;
}
